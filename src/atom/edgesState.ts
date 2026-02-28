import type { Edge } from '@xyflow/react'
import { atom } from 'recoil'

export const edgesState = atom<Edge[]>({
  key: 'edgesState',
  default: [],
})
