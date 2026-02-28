export interface APINode {
  id: string
  type: string
  data: {
    status: number
    method: string
    endpoint: string
  }
  position: {
    x: number
    y: number
  }
}
