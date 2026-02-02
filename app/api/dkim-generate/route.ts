import { NextRequest, NextResponse } from 'next/server'
import { generateKeyPairSync } from 'crypto'
import { rateLimit, getClientIdentifier } from '@/lib/middleware/rate-limit'

// DKIM key generation using Node.js crypto
function generateDKIMKeys(keySize: 1024 | 2048): { publicKey: string; privateKey: string } {
  
  const { publicKey, privateKey } = generateKeyPairSync('rsa', {
    modulusLength: keySize,
    publicKeyEncoding: {
      type: 'spki',
      format: 'pem',
    },
    privateKeyEncoding: {
      type: 'pkcs8',
      format: 'pem',
    },
  })

  // Extract public key for DNS record (base64, no headers)
  const publicKeyBase64 = publicKey
    .replace(/-----BEGIN PUBLIC KEY-----/g, '')
    .replace(/-----END PUBLIC KEY-----/g, '')
    .replace(/\s/g, '')

  return {
    publicKey: publicKeyBase64,
    privateKey,
  }
}

function createDNSRecord(
  selector: string,
  domain: string,
  publicKey: string,
  keySize: number
): string {
  // Create DKIM DNS record
  // Format: v=DKIM1; k=rsa; p=<public key>
  return `v=DKIM1; k=rsa; p=${publicKey}`
}

export async function POST(request: NextRequest) {
  // Rate limiting: 10 requests per minute per IP (key generation is CPU-intensive)
  const clientId = getClientIdentifier(request)
  const limitResult = rateLimit(clientId, {
    windowMs: 60 * 1000,
    maxRequests: 10,
  })

  if (!limitResult.allowed) {
    return NextResponse.json(
      {
        error: 'Rate limit exceeded',
        message: 'Too many requests. Please try again later.',
        resetAt: new Date(limitResult.resetAt).toISOString(),
      },
      {
        status: 429,
        headers: {
          'X-RateLimit-Limit': '10',
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': limitResult.resetAt.toString(),
          'Retry-After': Math.ceil((limitResult.resetAt - Date.now()) / 1000).toString(),
        },
      }
    )
  }

  try {
    const { domain, selector, keySize } = await request.json()

    if (!domain || !selector) {
      return NextResponse.json(
        { error: 'Domain and selector are required' },
        { status: 400 }
      )
    }

    if (keySize !== 1024 && keySize !== 2048) {
      return NextResponse.json(
        { error: 'Key size must be 1024 or 2048' },
        { status: 400 }
      )
    }

    const { publicKey, privateKey } = generateDKIMKeys(keySize as 1024 | 2048)
    const dnsRecord = createDNSRecord(selector, domain, publicKey, keySize)

    return NextResponse.json({
      domain,
      selector,
      keySize,
      publicKey,
      privateKey,
      dnsRecord,
    }, {
      headers: {
        'X-RateLimit-Limit': '10',
        'X-RateLimit-Remaining': limitResult.remaining.toString(),
        'X-RateLimit-Reset': limitResult.resetAt.toString(),
      },
    })
  } catch (error) {
    console.error('DKIM generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate DKIM keys' },
      { status: 500 }
    )
  }
}
