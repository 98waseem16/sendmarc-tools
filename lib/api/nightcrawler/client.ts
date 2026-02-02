/**
 * Nightcrawler API Client
 * Handles authentication, requests, and error handling
 */

import type {
  ARecord,
  MXRecord,
  NSRecord,
  TXTRecord,
  DMARCRecord,
  SPFRecord,
  DKIMRecord,
  MTASTSRecord,
  TLSRPTRecord,
  BIMIRecord,
  BlacklistResponse,
  ReverseLookup,
  ReverseLookups,
  NightcrawlerRequestOptions,
  ErrorMessage,
  HTTPValidationError,
} from './types'

export class NightcrawlerError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public code?: string
  ) {
    super(message)
    this.name = 'NightcrawlerError'
  }
}

class NightcrawlerClient {
  private baseUrl: string
  private apiKey: string | null

  constructor() {
    this.baseUrl = process.env.NIGHTCRAWLER_API_URL || 'https://nightcrawler.sendmarc.dev'
    this.apiKey = process.env.NIGHTCRAWLER_BEARER_TOKEN || null
  }

  async request<T>(
    endpoint: string,
    options: RequestInit = {},
    queryParams?: Record<string, string | number | boolean | undefined>
  ): Promise<T> {
    // Build URL with query parameters
    const url = new URL(`${this.baseUrl}${endpoint}`)
    if (queryParams) {
      Object.entries(queryParams).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value))
        }
      })
    }

    // Prepare headers
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        ...(options.headers as Record<string, string>),
      }

      // Add authentication
      if (this.apiKey) {
        headers['Authorization'] = `Bearer ${this.apiKey}`
      }

    try {
      const response = await fetch(url.toString(), {
        ...options,
        headers,
      })

      // Handle different status codes
      if (response.status === 404) {
        // 404 means record not found - this is expected for missing records
        throw new NightcrawlerError('Record not found', 404, 'NOT_FOUND')
      }

      if (response.status === 412) {
        // 412 means domain does not exist
        throw new NightcrawlerError('Domain does not exist', 412, 'DOMAIN_NOT_EXISTS')
      }

      if (response.status === 408) {
        // 408 means timeout
        throw new NightcrawlerError('DNS query timeout', 408, 'TIMEOUT')
      }

      if (response.status === 400) {
        const error: ErrorMessage = await response.json().catch(() => ({
          detail: 'Bad request',
        }))
        throw new NightcrawlerError(error.detail || 'Bad request', 400, 'BAD_REQUEST')
      }

      if (response.status === 422) {
        const error: HTTPValidationError = await response.json().catch(() => ({
          detail: [],
        }))
        const message =
          error.detail?.[0]?.msg || 'Validation error'
        throw new NightcrawlerError(message, 422, 'VALIDATION_ERROR')
      }

      if (!response.ok) {
        const error: ErrorMessage = await response.json().catch(() => ({
          detail: `HTTP ${response.status}`,
        }))
        throw new NightcrawlerError(
          error.detail || `HTTP ${response.status}`,
          response.status
        )
      }

      return await response.json()
    } catch (error) {
      if (error instanceof NightcrawlerError) {
        throw error
      }
      // Network or other errors
      throw new NightcrawlerError(
        error instanceof Error ? error.message : 'Network error',
        0,
        'NETWORK_ERROR'
      )
    }
  }

  // Lookup endpoints
  async lookupA(
    domain: string,
    options?: NightcrawlerRequestOptions
  ): Promise<ARecord> {
    return this.request<ARecord>(
      `/lookup/a/${encodeURIComponent(domain)}`,
      { method: 'GET' },
      {
        strategy: options?.strategy || 'fast',
        timeout: options?.timeout,
      }
    )
  }

  async lookupMX(
    domain: string,
    options?: NightcrawlerRequestOptions
  ): Promise<MXRecord> {
    return this.request<MXRecord>(
      `/lookup/mx/${encodeURIComponent(domain)}`,
      { method: 'GET' },
      {
        strategy: options?.strategy || 'fast',
        timeout: options?.timeout,
      }
    )
  }

  async lookupNS(
    domain: string,
    options?: NightcrawlerRequestOptions
  ): Promise<NSRecord> {
    return this.request<NSRecord>(
      `/lookup/ns/${encodeURIComponent(domain)}`,
      { method: 'GET' },
      {
        strategy: options?.strategy || 'fast',
        timeout: options?.timeout,
      }
    )
  }

  async lookupTXT(
    domain: string,
    options?: NightcrawlerRequestOptions
  ): Promise<TXTRecord> {
    return this.request<TXTRecord>(
      `/lookup/txt/${encodeURIComponent(domain)}`,
      { method: 'GET' },
      {
        strategy: options?.strategy || 'fast',
        timeout: options?.timeout,
      }
    )
  }

  async lookupDMARC(
    domain: string,
    options?: NightcrawlerRequestOptions
  ): Promise<DMARCRecord> {
    return this.request<DMARCRecord>(
      `/lookup/dmarc/${encodeURIComponent(domain)}`,
      { method: 'GET' },
      {
        strategy: options?.strategy || 'fast',
        timeout: options?.timeout,
      }
    )
  }

  async lookupSPF(
    domain: string,
    options?: NightcrawlerRequestOptions
  ): Promise<SPFRecord> {
    return this.request<SPFRecord>(
      `/lookup/spf/${encodeURIComponent(domain)}`,
      { method: 'GET' },
      {
        strategy: options?.strategy || 'fast',
        timeout: options?.timeout,
      }
    )
  }

  async lookupDKIM(
    domain: string,
    selector: string,
    options?: NightcrawlerRequestOptions
  ): Promise<DKIMRecord> {
    return this.request<DKIMRecord>(
      `/lookup/dkim/${encodeURIComponent(domain)}/${encodeURIComponent(selector)}`,
      { method: 'GET' },
      {
        strategy: options?.strategy || 'fast',
        timeout: options?.timeout,
      }
    )
  }

  async lookupMTASTS(
    domain: string,
    options?: NightcrawlerRequestOptions
  ): Promise<MTASTSRecord> {
    return this.request<MTASTSRecord>(
      `/lookup/mta-sts/${encodeURIComponent(domain)}`,
      { method: 'GET' },
      {
        strategy: options?.strategy || 'fast',
        timeout: options?.timeout,
      }
    )
  }

  async lookupTLSRPT(
    domain: string,
    options?: NightcrawlerRequestOptions
  ): Promise<TLSRPTRecord> {
    return this.request<TLSRPTRecord>(
      `/lookup/tls-rpt/${encodeURIComponent(domain)}`,
      { method: 'GET' },
      {
        strategy: options?.strategy || 'fast',
        timeout: options?.timeout,
      }
    )
  }

  async lookupBIMI(
    domain: string,
    options?: NightcrawlerRequestOptions
  ): Promise<BIMIRecord> {
    return this.request<BIMIRecord>(
      `/lookup/bimi/${encodeURIComponent(domain)}`,
      { method: 'GET' },
      {
        strategy: options?.strategy || 'fast',
        timeout: options?.timeout,
      }
    )
  }

  async checkBlacklist(ip: string): Promise<BlacklistResponse> {
    return this.request<BlacklistResponse>(
      `/blacklisted/${encodeURIComponent(ip)}`,
      { method: 'GET' }
    )
  }

  async reverseLookup(ip: string): Promise<ReverseLookup> {
    return this.request<ReverseLookup>(
      `/lookup/reverse/${encodeURIComponent(ip)}`,
      { method: 'GET' }
    )
  }

  async reverseLookups(ips: string[]): Promise<ReverseLookups> {
    return this.request<ReverseLookups>(
      `/lookup/reverse/`,
      {
        method: 'POST',
        body: JSON.stringify(ips),
      }
    )
  }
}

// Export singleton instance
export const nightcrawler = new NightcrawlerClient()
