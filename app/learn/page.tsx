import Link from 'next/link'
import type { Metadata } from 'next'
import { Shield, Lock, Key, Mail, FileText } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Email Security Learning Hub | Sendmarc Tools',
  description:
    'Learn about DMARC, SPF, DKIM, and email authentication protocols. Comprehensive guides to improve your email security.',
}

const articles = [
  {
    slug: 'what-is-dmarc',
    title: 'What is DMARC?',
    description:
      'Learn how DMARC protects your domain from email spoofing and phishing attacks.',
    icon: Shield,
    category: 'Authentication',
  },
  {
    slug: 'what-is-spf',
    title: 'What is SPF?',
    description:
      'Understand how SPF (Sender Policy Framework) authorizes mail servers to send on your behalf.',
    icon: Lock,
    category: 'Authentication',
  },
  {
    slug: 'what-is-dkim',
    title: 'What is DKIM?',
    description:
      'Discover how DKIM uses cryptographic signatures to verify email authenticity.',
    icon: Key,
    category: 'Authentication',
  },
  {
    slug: 'spf-lookup-limit',
    title: 'SPF Lookup Limit Explained',
    description:
      'Understand the 10 DNS lookup limit and how to optimize your SPF record.',
    icon: FileText,
    category: 'Configuration',
  },
  {
    slug: 'dmarc-policies',
    title: 'DMARC Policies Guide',
    description:
      'Learn the difference between p=none, p=quarantine, and p=reject policies.',
    icon: Shield,
    category: 'Configuration',
  },
  {
    slug: 'spf-subdomain-alignment',
    title: 'SPF Subdomain Alignment',
    description:
      'Understand how subdomain alignment works and when to use it.',
    icon: Lock,
    category: 'Advanced',
  },
  {
    slug: 'email-authentication-basics',
    title: 'Email Authentication Basics',
    description:
      'A comprehensive guide to SPF, DKIM, and DMARC for beginners.',
    icon: Mail,
    category: 'Getting Started',
  },
]

export default function LearnPage() {
  return (
    <div className="min-h-screen">
      <section className="gradient-hero text-white py-20">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Email Security Learning Hub
            </h1>
            <p className="text-xl text-white/80 mb-8">
              Comprehensive guides to help you understand and implement email
              authentication protocols.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-main max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <Link
                key={article.slug}
                href={`/learn/${article.slug}`}
                className="card p-6 hover-lift transition-all"
              >
                <article.icon className="w-8 h-8 text-sendmarc-blue-500 mb-4" />
                <div className="text-sm text-sendmarc-blue-500 font-medium mb-2">
                  {article.category}
                </div>
                <h2 className="text-xl font-bold mb-2 text-sendmarc-blue-950">
                  {article.title}
                </h2>
                <p className="text-sendmarc-gray-600">{article.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
