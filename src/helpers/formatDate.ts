export const formatDate = (dateString: string, format = 'longDate'): string => {
  const date = new Date(dateString)

  switch (format) {
    case 'shortDate': // Example: 08/21/2024
      return date.toLocaleDateString('en-US')

    case 'longDate': // Example: August 21, 2024
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })

    case 'shortDateTime': // Example: 08/21/2024, 05:27 AM
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        hour12: true,
      })

    case 'longDateTime': // Example: August 21, 2024, 05:27:27 AM
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        hour12: true,
      })

    case 'timeOnly': // Example: 05:27 AM
      return date.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        hour12: true,
      })

    case 'ISO': // Example: 2024-08-21T05:27:27.239Z
      return date.toISOString()

    default:
      return date.toLocaleString() // Default: August 21, 2024, 5:27:27 AM
  }
}
