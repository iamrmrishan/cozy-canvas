"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Type } from "lucide-react"
import type { NodeData } from "@/app/page"
import { ConnectionHandle } from "../connetion-handle"

interface TextNodeProps {
  node: NodeData
  isSelected: boolean
  isDragging: boolean
  onMouseDown: (e: React.MouseEvent) => void
  onTouchStart: (e: React.TouchEvent) => void
  onStartConnection: (
    nodeId: string,
    handleId: string,
    handleType: "source" | "target",
    position: { x: number; y: number },
  ) => void
  onCompleteConnection: (nodeId: string, handleId: string, handleType: "source" | "target") => void
  isConnecting: boolean
  isMobile: boolean
}

export function TextNode({
  node,
  isSelected,
  isDragging,
  onMouseDown,
  onTouchStart,
  onStartConnection,
  onCompleteConnection,
  isConnecting,
  isMobile,
}: TextNodeProps) {
  return (
    <div
      className={`absolute cursor-move ${isDragging ? "z-50" : "z-10"}`}
      style={{
        left: node.position.x,
        top: node.position.y,
        transform: isDragging ? "scale(1.05)" : "scale(1)",
        transition: isDragging ? "none" : "transform 0.2s ease",
        width: isMobile ? "200px" : "250px",
      }}
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
    >
      <Card
        className={`shadow-lg relative ${isSelected ? "ring-2 ring-blue-500" : ""} ${isDragging ? "shadow-2xl" : ""}`}
      >
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Type className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-gray-600">Text Node</span>
          </div>
          <div
            className="min-h-[60px] p-3 rounded border bg-white"
            style={{
              fontSize: node.style?.fontSize || 16,
              fontWeight: node.style?.fontWeight || "normal",
              color: node.style?.color || "#000000",
              backgroundColor: node.style?.backgroundColor || "#ffffff",
            }}
          >
            {node.content || "Enter text content..."}
          </div>
        </CardContent>

        {/* Connection Handles */}
        <ConnectionHandle
          nodeId={node.id}
          handleId="input"
          type="target"
          position="top"
          onStartConnection={onStartConnection}
          onCompleteConnection={onCompleteConnection}
          isConnecting={isConnecting}
        />
        <ConnectionHandle
          nodeId={node.id}
          handleId="output"
          type="source"
          position="bottom"
          onStartConnection={onStartConnection}
          onCompleteConnection={onCompleteConnection}
          isConnecting={isConnecting}
        />
      </Card>
    </div>
  )
}
