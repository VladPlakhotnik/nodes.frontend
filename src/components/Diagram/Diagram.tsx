import type { Connection, Edge, Node, NodeChange } from '@xyflow/react'
import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  addEdge,
  applyNodeChanges,
  useEdgesState,
  useReactFlow,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useRecoilState } from 'recoil'

import { useModalManager } from '../../atom/editorState'
import { nodesState } from '../../atom/nodesState'
import { CustomAPINode, CustomERDNode, CustomTableNode } from '../CustomNodes'
import type { APINode, TableNode } from '../CustomNodes'
import { DeployBar } from '../DeployBar'
import { DiagramSwitch } from '../DiagramSwitch'
import { EditorFlow } from '../EditorBar'
import { MenuBar } from '../MenuBar'
import { TrainingModal } from '../TrainingModal'
import { DndFlowContainer, ReactFlowWrapper } from './Diagram.styled'
import { useGetDiagram, useUpdateDiagram } from './queries'

// const initialNodes: TableNode[] | APINode[] | ERDNode[] = []

const nodeTypes = {
  customTable: CustomTableNode,
  customApi: CustomAPINode,
  customErd: CustomERDNode,
}

const Diagram: React.FC = () => {
  const reactFlowWrapper = useRef<HTMLDivElement | null>(null)
  const { id } = useParams<{ id: string }>()

  // const [nodes, setNodes, onNodesChange] = useNodesState<TableNode | APINode>(
  //   initialNodes,
  // )
  const [nodes, setNodes] = useRecoilState(nodesState)
  const { data: diagramData } = useGetDiagram(id!)
  const { mutate: updateDiagram } = useUpdateDiagram()

  // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-arguments
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([])
  const [selectedEdge, setSelectedEdge] = useState<Edge | null>(null)
  const { screenToFlowPosition } = useReactFlow()
  const [isTrainingModalOpen, setTrainingModalOpen] = useState(!nodes.length)
  const [isStaticView, setStaticView] = useState(false)

  const { activeModal, openModal } = useModalManager()

  const staticData = {
    name: 'TestDiagram',
    description: 'TestDiagram',
    tables: [
      { name: 'User', columns: [], position: {} },
      { name: 'Group', columns: [], position: {} },
    ],
    open_api_spec: {
      paths: {
        '/user/': { get: {}, post: {} },
        '/user/{id}': { get: {}, put: {}, delete: {} },
        '/group/': { get: {}, post: {} },
        '/group/{id}': { get: {}, put: {}, delete: {} },
      },
    },
  }

  useEffect(() => {
    if (isStaticView) {
      const tableNodes: TableNode[] = staticData.tables.map((table, idx) => ({
        id: `table_${idx}`,
        type: 'customTable',
        position: { x: 500, y: 100 + idx * 400 },
        data: {
          name: table.name,
        },
      }))

      const apiNodes: APINode[] = []
      const apiEdges: Edge[] = []

      const tableYOffset = 150
      const apiXOffset = 250
      const apiYOffset = 150

      const paths = staticData.open_api_spec.paths as Record<
        string,
        Record<string, unknown>
      >

      tableNodes.forEach((tableNode, tableIndex) => {
        const basePosition = tableNode.position

        const relatedPaths = Object.entries(paths).filter(([path]) => {
          return (
            typeof path === 'string' &&
            path.includes(tableNode.data.name.toLowerCase())
          )
        })

        const methodGroups: Record<string, APINode[]> = {}

        relatedPaths.forEach(([path, methods], pathIndex) => {
          Object.entries(methods).forEach(([method], methodIndex) => {
            const apiNode: APINode = {
              id: `api_${tableIndex}_${pathIndex}_${methodIndex}`,
              type: 'customApi',
              position: {
                x: basePosition.x,
                y:
                  basePosition.y +
                  tableYOffset +
                  (methodGroups[method]?.length || 0) * apiYOffset,
              },
              data: {
                status: 200,
                method: method.toUpperCase(),
                endpoint: path,
              },
            }

            if (!methodGroups[method]) {
              methodGroups[method] = []
            }
            methodGroups[method].push(apiNode)

            apiNodes.push(apiNode)

            const edge: Edge = {
              id: `edge_${tableIndex}_${pathIndex}_${methodIndex}`,
              source: tableNode.id,
              target: apiNode.id,
            }

            apiEdges.push(edge)
          })
        })

        const methods = Object.keys(methodGroups)

        methods.forEach((method, methodIndex) => {
          methodGroups[method].forEach(node => {
            node.position.x =
              basePosition.x +
              methodIndex * apiXOffset -
              ((methods.length - 1) * apiXOffset) / 2
          })
        })
      })

      setNodes([...tableNodes, ...apiNodes])
      setEdges(apiEdges)
    }
  }, [isStaticView, setNodes, setEdges])

  // useEffect(() => {
  //   const tableNodes: TableNode[] = data.tables.map((table, idx) => ({
  //     id: `table_${idx}`,
  //     type: 'customTable',
  //     position: { x: 500, y: 100 + idx * 400 },
  //     data: {
  //       name: table.name,
  //     },
  //   }))

  //   const apiNodes: APINode[] = []
  //   const apiEdges: Edge[] = []

  //   const tableYOffset = 150
  //   const apiXOffset = 250
  //   const apiYOffset = 150

  //   const paths = data.open_api_spec.paths as Record<
  //     string,
  //     Record<string, unknown>
  //   >

  //   tableNodes.forEach((tableNode, tableIndex) => {
  //     const basePosition = tableNode.position

  //     const relatedPaths = Object.entries(paths).filter(([path]) => {
  //       return (
  //         typeof path === 'string' &&
  //         path.includes(tableNode.data.name.toLowerCase())
  //       )
  //     })

  //     const methodGroups: Record<string, APINode[]> = {}

  //     relatedPaths.forEach(([path, methods], pathIndex) => {
  //       Object.entries(methods).forEach(([method], methodIndex) => {
  //         const apiNode: APINode = {
  //           id: `api_${tableIndex}_${pathIndex}_${methodIndex}`,
  //           type: 'customApi',
  //           position: {
  //             x: basePosition.x,
  //             y:
  //               basePosition.y +
  //               tableYOffset +
  //               (methodGroups[method]?.length || 0) * apiYOffset,
  //           },
  //           data: {
  //             status: 200,
  //             method: method.toUpperCase(),
  //             endpoint: path,
  //           },
  //         }

  //         if (!methodGroups[method]) {
  //           methodGroups[method] = []
  //         }
  //         methodGroups[method].push(apiNode)

  //         apiNodes.push(apiNode)

  //         const edge: Edge = {
  //           id: `edge_${tableIndex}_${pathIndex}_${methodIndex}`,
  //           source: tableNode.id,
  //           target: apiNode.id,
  //         }

  //         apiEdges.push(edge)
  //       })
  //     })

  //     const methods = Object.keys(methodGroups)

  //     methods.forEach((method, methodIndex) => {
  //       methodGroups[method].forEach(node => {
  //         node.position.x =
  //           basePosition.x +
  //           methodIndex * apiXOffset -
  //           ((methods.length - 1) * apiXOffset) / 2
  //       })
  //     })
  //   })

  //   setNodes([...tableNodes, ...apiNodes])
  //   setEdges(apiEdges)
  // }, [setNodes, setEdges])

  const onConnect = useCallback((params: Connection) => {
    setEdges(eds => addEdge(params, eds))
  }, [])

  const handleUpdateDiagram = () => {
    if (diagramData) {
      const updatedDiagram = {
        ...diagramData,
        tables: nodes,
      }

      updateDiagram(updatedDiagram)
    }
  }

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault()
      const data = event.dataTransfer.getData('application/reactflow')
      const parsedData = JSON.parse(data)

      if (!parsedData.type) return

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      })
      const newNode: TableNode = {
        id: parsedData.data.id,
        type: parsedData.type,
        position,
        data: parsedData.data,
      }

      setNodes(nds => nds.concat(newNode))
    },
    [screenToFlowPosition, setNodes],
  )

  const handleNodesChange = useCallback(
    (changes: NodeChange<Node>[]) =>
      setNodes(nds => applyNodeChanges(changes, nds)),
    [setNodes],
  )

  const onEdgeClick = useCallback((_event: React.MouseEvent, edge: Edge) => {
    setSelectedEdge(edge)
    openModal(edge.id)
  }, [])

  return (
    <DndFlowContainer>
      <MenuBar projectName={diagramData?.name} />
      <DeployBar onClick={handleUpdateDiagram} />
      <DiagramSwitch onClick={() => setStaticView(prev => !prev)} />
      <ReactFlowWrapper ref={reactFlowWrapper}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={handleNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodeTypes={nodeTypes}
          onEdgeClick={onEdgeClick}
          colorMode='dark'
          fitView
        >
          <MiniMap pannable />
          <Background />
          <Controls orientation='horizontal' />
        </ReactFlow>
      </ReactFlowWrapper>
      {isTrainingModalOpen && (
        <TrainingModal onClose={() => setTrainingModalOpen(false)} />
      )}
      {activeModal?.includes('xy-edge') && <EditorFlow data={selectedEdge} />}
    </DndFlowContainer>
  )
}

export const DiagramWrapper: React.FC = () => (
  <ReactFlowProvider>
    <Diagram />
  </ReactFlowProvider>
)
