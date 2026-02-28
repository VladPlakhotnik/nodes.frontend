export const getMethodColor = (method: string): string => {
  switch (method) {
    case 'GET':
      return '#28a745'
    case 'POST':
      return '#ffc107'
    case 'PUT':
      return '#fe7209'
    case 'DELETE':
      return '#dc3545'
    default:
      return '#6c757d'
  }
}
