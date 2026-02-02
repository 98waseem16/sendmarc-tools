/**
 * TypeScript types for Nightcrawler API based on OpenAPI schema
 */

export type CheckStatus = 'OK' | 'Info' | 'Warn' | 'Error' | 'Fatal' | 'Disabled'

export type StrategyEnum = 'fast' | 'fresh'

export interface CheckMessage {
  msg_code: string
  msg: string
  status: CheckStatus
  params?: Record<string, any> | null
}

export interface DirectiveDetail {
  directive: string
  title: string
  value: string
  status: CheckStatus
  checks: CheckMessage[]
}

// Base DNS Record types
export interface BaseDNSRecord {
  rdtype: string
  domain: string
  full_domain: string
  ttl: number
  cnames: CNAMERecord[]
  ns_addr: string
  ns_proto: string
}

export interface CNAMERecord {
  rdtype: 'CNAME'
  domain: string
  ttl: number
  cname: string
}

// Specific record types
export interface ARecord extends BaseDNSRecord {
  rdtype: 'A'
  addresses: (string | string)[]
}

export interface MXRecord extends BaseDNSRecord {
  rdtype: 'MX'
  mailservers: MXEntry[]
  mx_provider: string
}

export interface MXEntry {
  preference: number
  exchange: string
}

export interface NSRecord extends BaseDNSRecord {
  rdtype: 'NS'
  domain_provider: string
  nameservers: string[]
}

export interface TXTRecord extends BaseDNSRecord {
  rdtype: 'TXT'
  entries: string[]
}

export interface DMARCRecord extends BaseDNSRecord {
  rdtype: 'TXT'
  entries: string[]
  inherited_from: string | null
  organizational_domain: string | null
}

export interface SPFRecord extends BaseDNSRecord {
  rdtype: 'TXT'
  entries: string[]
}

export interface DKIMRecord extends BaseDNSRecord {
  rdtype: 'TXT'
  selector: string
  entries: string[]
}

export interface MTASTSRecord extends BaseDNSRecord {
  rdtype: 'TXT'
  entries: string[]
}

export interface TLSRPTRecord extends BaseDNSRecord {
  rdtype: 'TXT'
  entries: string[]
}

export interface BIMIRecord extends BaseDNSRecord {
  rdtype: 'TXT'
  selector: 'default'
  entries: string[]
}

// Explanation types
export interface DMARCSummary {
  organizational_domain: string | null
  policy: string
  subdomain_policy: string
  nondomain_policy: string
  policy_percentage: number
  testing: boolean
  dkim_alignment: string
  spf_alignment: string
  aggregate_reporting_interval: number
  aggregate_reporting_addresses: string[]
  failure_reporting_options: Record<string, string>
  failure_reporting_format: string
  failure_reporting_addresses: string[]
  dmarc_providers: string[]
  is_dmarcbis: boolean
  record_parts: Record<string, string>
}

export interface DMARCExplanation {
  record: DMARCRecord | null
  record_status: CheckStatus
  summary: DMARCSummary | null
  status: CheckStatus
  checks: CheckMessage[]
  directives: DirectiveDetail[]
}

export interface SPFSummary {
  all_qualifier: '-' | '?' | '~' | '+'
  all_qualifier_name: string
  num_lookup: number
  num_secondary_lookup: number
  num_void_lookup: number
  lookup_status: CheckStatus
  root_record_size: number
  redirected_to: string | null
  record_parts: Record<string, string>[]
}

export interface SPFExplanation {
  record: SPFRecord | null
  record_status: CheckStatus
  summary: SPFSummary
  status: CheckStatus
  checks: CheckMessage[]
  directives: DirectiveDetail[]
  spf_tree: SPFLite
  ip4_ranges: string[]
  ip6_ranges: string[]
}

export interface SPFLite {
  status: CheckStatus
  record_type: 'SPF' | 'MX' | 'A'
  domain: string
  record: string | string[]
  children: SPFLite[]
}

export interface DKIMSummary {
  version: string
  allowed_hash_algorithms: string[]
  key_type: string
  service_types: string[]
  flags: Record<string, string>
  has_valid_key: boolean
  key_length: number | null
}

export interface DKIMExplanation {
  record: DKIMRecord | null
  record_status: CheckStatus
  summary: DKIMSummary
  status: CheckStatus
  checks: CheckMessage[]
  directives: DirectiveDetail[]
}

export interface DKIMList {
  status: CheckStatus
  num_records: number
  records: DKIMExplanation[]
  checks?: CheckMessage[] | null
}

export interface MTASTSSummary {
  has_policy: boolean
  policy_mode: string
  policy_mx: string[]
  policy_max_age: number
}

export interface MTASTSExplanation {
  record: MTASTSRecord
  record_status: CheckStatus
  summary: MTASTSSummary
  status: CheckStatus
  checks: CheckMessage[]
  directives: DirectiveDetail[]
}

export interface TLSRPTSummary {
  reporting_addresses: string[]
  tlsrpt_providers: string[]
}

export interface TLSRPTExplanation {
  record: TLSRPTRecord | null
  record_status: CheckStatus
  summary: TLSRPTSummary | null
  status: CheckStatus
  checks: CheckMessage[]
  directives: DirectiveDetail[]
}

export interface BIMISummary {
  has_logo: boolean
  has_valid_logo: boolean
  logo_url: string | null
  logo_size: number | null
  has_certificate: boolean
  has_valid_certificate: boolean
  certificate_cn: string | null
  certificate_expires: string | null
}

export interface BIMIExplanation {
  record: BIMIRecord | null
  record_status: CheckStatus
  summary: BIMISummary | null
  status: CheckStatus
  checks: CheckMessage[]
  directives: DirectiveDetail[]
}

// Blacklist types
export interface BlacklistItem {
  blacklist: string
  code: string
  codes: string[]
}

export interface BlacklistResponse {
  ip: string
  is_blacklisted: boolean
  blacklists_checked: number
  blacklists: BlacklistItem[]
}

// Error types
export interface ErrorMessage {
  detail: string
}

export interface HTTPValidationError {
  detail: Array<{
    loc: (string | number)[]
    msg: string
    type: string
  }>
}

// Reverse lookup types
export interface ReverseLookup {
  names: string[]
}

export interface ReverseLookups {
  ips: Record<string, ReverseLookup | null>
}

// API Request options
export interface NightcrawlerRequestOptions {
  strategy?: StrategyEnum
  timeout?: number // 1-10 seconds
  acceptLanguage?: string
}
