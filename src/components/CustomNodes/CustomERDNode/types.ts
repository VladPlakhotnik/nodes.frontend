export interface ERDNode {
  id: string
  type: string
  data: {
    name: string
  }
  position: {
    x: number
    y: number
  }
}
