"use client"

import type React from "react"

import { useRef, useCallback } from "react"
import { TextNode } from "@/components/nodes/text-node"
import { ImageNode } from "@/components/nodes/image-node"
import { VideoNode } from "@/components/nodes/video-node"
import type { NodeData, Connection } from "@/app/page"
import { useMobile } from "@/hooks/use-mobile"

interface WorkflowCanvasProps {
  nodes: NodeData[]
  connections: Connection[]
  selectedNode: NodeData | null
  onSelectNode: (node: NodeData | null) => void
  onMoveNode: (nodeId: string, position: { x: number; y: number }) => void
  draggedNode: string | null
  setDraggedNode: (nodeId: string | null) => void
  isConnecting: boolean
  connectionStart: {
    nodeId: string
    handleId: string
    handleType: "source" | "target"
    position: { x: number; y: number }
  } | null
  tempConnection: { x: number; y: number } | null
  onStartConnection: (
    nodeId: string,
    handleId: string,
    handleType: "source" | "target",
    position: { x: number; y: number },
  ) => void
  onUpdateTempConnection: (position: { x: number; y: number }) => void
  onCompleteConnection: (nodeId: string, handleId: string, handleType: "source" | "target") => void
  onCancelConnection: () => void
  onDeleteConnection: (connectionId: string) => void
}

export function WorkflowCanvas({
  nodes,
  connections,
  selectedNode,
  onSelectNode,
  onMoveNode,
  draggedNode,
  setDraggedNode,
  isConnecting,
  connectionStart,
  tempConnection,
  onStartConnection,
  onUpdateTempConnection,
  onCompleteConnection,
  onCancelConnection,
  onDeleteConnection,
}: WorkflowCanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null)
  const dragOffset = useRef<{ x: number; y: number }>({ x: 0, y: 0 })
  const isMobile = useMobile()

  const handleMouseDown = useCallback(
    (e: React.MouseEvent, node: NodeData) => {
      e.preventDefault()
      e.stopPropagation()

      const rect = canvasRef.current?.getBoundingClientRect()
      if (!rect) return

      dragOffset.current = {
        x: e.clientX - rect.left - node.position.x,
        y: e.clientY - rect.top - node.position.y,
      }

      setDraggedNode(node.id)
      onSelectNode(node)
    },
    [onSelectNode, setDraggedNode],
  )

  const handleTouchStart = useCallback(
    (e: React.TouchEvent, node: NodeData) => {
      e.preventDefault()
      e.stopPropagation()

      const rect = canvasRef.current?.getBoundingClientRect()
      if (!rect) return

      const touch = e.touches[0]
      dragOffset.current = {
        x: touch.clientX - rect.left - node.position.x,
        y: touch.clientY - rect.top - node.position.y,
      }

      setDraggedNode(node.id)
      onSelectNode(node)
    },
    [onSelectNode, setDraggedNode],
  )

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const rect = canvasRef.current?.getBoundingClientRect()
      if (!rect) return

      if (draggedNode) {
        const newPosition = {
          x: e.clientX - rect.left - dragOffset.current.x,
          y: e.clientY - rect.top - dragOffset.current.y,
        }
        onMoveNode(draggedNode, newPosition)
      } else if (isConnecting) {
        const mousePosition = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        }
        onUpdateTempConnection(mousePosition)
      }
    },
    [draggedNode, onMoveNode, isConnecting, onUpdateTempConnection],
  )

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      const rect = canvasRef.current?.getBoundingClientRect()
      if (!rect || !draggedNode) return

      const touch = e.touches[0]
      const newPosition = {
        x: touch.clientX - rect.left - dragOffset.current.x,
        y: touch.clientY - rect.top - dragOffset.current.y,
      }
      onMoveNode(draggedNode, newPosition)
    },
    [draggedNode, onMoveNode],
  )

  const handleMouseUp = useCallback(() => {
    if (draggedNode) {
      setDraggedNode(null)
    }
    // Don't cancel connection on mouse up - let handles manage connection state
  }, [draggedNode, setDraggedNode])

  const handleTouchEnd = useCallback(() => {
    if (draggedNode) {
      setDraggedNode(null)
    }
  }, [draggedNode, setDraggedNode])

  const handleCanvasClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) {
        onSelectNode(null)
        if (isConnecting) {
          onCancelConnection()
        }
      }
    },
    [onSelectNode, isConnecting, onCancelConnection],
  )

  const renderNode = (node: NodeData) => {
    const isSelected = selectedNode?.id === node.id
    const isDragging = draggedNode === node.id

    const nodeProps = {
      node,
      isSelected,
      isDragging,
      onMouseDown: (e: React.MouseEvent) => handleMouseDown(e, node),
      onTouchStart: (e: React.TouchEvent) => handleTouchStart(e, node),
      onStartConnection,
      onCompleteConnection,
      isConnecting,
      isMobile,
    }

    switch (node.type) {
      case "text":
        return <TextNode key={node.id} {...nodeProps} />
      case "image":
        return <ImageNode key={node.id} {...nodeProps} />
      case "video":
        return <VideoNode key={node.id} {...nodeProps} />
      default:
        return null
    }
  }

  return (
    <div
      ref={canvasRef}
      className="w-full h-full relative overflow-auto cursor-default select-none"
      data-canvas="true"
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseUp={handleMouseUp}
      onTouchEnd={handleTouchEnd}
      onMouseLeave={handleMouseUp}
      onClick={handleCanvasClick}
      style={{
        backgroundImage: `radial-gradient(circle, #e5e7eb 1px, transparent 1px)`,
        backgroundSize: "20px 20px",
      }}
    >
      {/* Connection Lines */}
      <svg className="absolute inset-0 pointer-events-none" style={{ zIndex: 1 }}>
        {connections.map((connection) => {
          const sourceNode = nodes.find((n) => n.id === connection.sourceId)
          const targetNode = nodes.find((n) => n.id === connection.targetId)

          if (!sourceNode || !targetNode) return null

          const sourceX = sourceNode.position.x + (isMobile ? 100 : 140) // Adjust for node width
          const sourceY = sourceNode.position.y + (isMobile ? 100 : 120) // Bottom of source node
          const targetX = targetNode.position.x + (isMobile ? 100 : 140)
          const targetY = targetNode.position.y + (isMobile ? 20 : 20) // Top of target node

          // Create curved path
          const midY = sourceY + (targetY - sourceY) / 2
          const path = `M ${sourceX} ${sourceY} C ${sourceX} ${midY}, ${targetX} ${midY}, ${targetX} ${targetY}`

          return (
            <g key={connection.id}>
              <path
                d={path}
                stroke="#6b7280"
                strokeWidth="2"
                fill="none"
                className="hover:stroke-blue-500 cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation()
                  onDeleteConnection(connection.id)
                }}
              />
              {/* Connection delete button */}
              <circle
                cx={sourceX + (targetX - sourceX) / 2}
                cy={sourceY + (targetY - sourceY) / 2}
                r="8"
                fill="white"
                stroke="#6b7280"
                strokeWidth="1"
                className="hover:fill-red-100 cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation()
                  onDeleteConnection(connection.id)
                }}
              />
              <text
                x={sourceX + (targetX - sourceX) / 2}
                y={sourceY + (targetY - sourceY) / 2 + 1}
                textAnchor="middle"
                fontSize="10"
                fill="#6b7280"
                className="pointer-events-none select-none"
              >
                ×
              </text>
            </g>
          )
        })}

        {/* Temporary connection line while dragging */}
        {isConnecting && connectionStart && tempConnection && (
          <path
            d={`M ${connectionStart.position.x} ${connectionStart.position.y} L ${tempConnection.x} ${tempConnection.y}`}
            stroke="#3b82f6"
            strokeWidth="2"
            strokeDasharray="5,5"
            fill="none"
          />
        )}
      </svg>

      {/* Nodes */}
      <div style={{ zIndex: 2 }} className="relative">
        {nodes.map(renderNode)}
      </div>
    </div>
  )
}

