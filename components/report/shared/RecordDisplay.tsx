import { CopyButton } from '@/components/ui/CopyButton'

interface RecordDisplayProps {
  record: string
  label?: string
  variant?: 'light' | 'dark'
  copyable?: boolean
}

export function RecordDisplay({
  record,
  label,
  variant = 'light',
  copyable = true,
}: RecordDisplayProps) {
  const classes =
    variant === 'dark' ? 'dns-record-dark' : 'dns-record'

  return (
    <div>
      {label && (
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-sendmarc-gray-600">
            {label}:
          </label>
          {copyable && <CopyButton text={record} variant="icon" />}
        </div>
      )}
      <div className={classes}>{record}</div>
    </div>
  )
}
