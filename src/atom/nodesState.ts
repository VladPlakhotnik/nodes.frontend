import type { Node } from '@xyflow/react'
import { atom } from 'recoil'

export const nodesState = atom<Node[]>({
  key: 'nodesState',
  default: [],
})
