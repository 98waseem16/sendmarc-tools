// PDF export utility using browser's print functionality
// For a more advanced solution, consider using libraries like jsPDF or react-pdf

export function exportToPDF(domain: string) {
  // Create a printable version of the report
  const printWindow = window.open('', '_blank')
  if (!printWindow) {
    alert('Please allow popups to export PDF')
    return
  }

  // Get the report content
  const reportContent = document.querySelector('.unified-report-content')
  if (!reportContent) {
    alert('Report content not found')
    return
  }

  // Create HTML for printing
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Email Security Report - ${domain}</title>
        <style>
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            padding: 20px;
            color: #041221;
          }
          h1 { color: #0068D3; }
          h2 { color: #041221; margin-top: 30px; }
          .section { margin-bottom: 30px; }
          .badge { display: inline-block; padding: 4px 8px; border-radius: 4px; font-size: 12px; }
          .badge-success { background: #D4EDDA; color: #135327; }
          .badge-warning { background: #FFF3CD; color: #7D5A0B; }
          .badge-error { background: #F8D7DA; color: #65131A; }
          table { width: 100%; border-collapse: collapse; margin: 15px 0; }
          th, td { padding: 8px; text-align: left; border-bottom: 1px solid #E5E7EB; }
          th { background: #F9F9F9; font-weight: 600; }
          .mono { font-family: monospace; font-size: 12px; }
          @media print {
            @page { margin: 1cm; }
            body { padding: 0; }
          }
        </style>
      </head>
      <body>
        <h1>Email Security Report</h1>
        <p><strong>Domain:</strong> ${domain}</p>
        <p><strong>Generated:</strong> ${new Date().toLocaleString()}</p>
        ${reportContent.innerHTML}
      </body>
    </html>
  `

  printWindow.document.write(html)
  printWindow.document.close()

  // Wait for content to load, then trigger print
  setTimeout(() => {
    printWindow.print()
  }, 250)
}

export function shareReport(domain: string) {
  const url = `${window.location.origin}/analyze/${domain}`
  
  if (navigator.share) {
    navigator.share({
      title: `Email Security Report for ${domain}`,
      text: `Check out the email security analysis for ${domain}`,
      url: url,
    }).catch((err) => {
      console.log('Error sharing:', err)
      copyToClipboard(url)
    })
  } else {
    copyToClipboard(url)
  }
}

function copyToClipboard(text: string) {
  navigator.clipboard.writeText(text).then(() => {
    alert('Link copied to clipboard!')
  }).catch(() => {
    // Fallback for older browsers
    const textarea = document.createElement('textarea')
    textarea.value = text
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand('copy')
    document.body.removeChild(textarea)
    alert('Link copied to clipboard!')
  })
}
