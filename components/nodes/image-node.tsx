"use client"

import type React from "react"

import { memo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { ImageIcon, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { NodeData } from "@/app/page"
import { ConnectionHandle } from "../connetion-handle"

interface ImageNodeProps {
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

export const ImageNode = memo(
  ({
    node,
    isSelected,
    isDragging,
    onMouseDown,
    onTouchStart,
    onStartConnection,
    onCompleteConnection,
    isConnecting,
    isMobile,
  }: ImageNodeProps) => {
    return (
      <div
        className={`absolute cursor-move ${isDragging ? "z-50" : "z-10"}`}
        style={{
          left: node.position.x,
          top: node.position.y,
          transform: isDragging ? "scale(1.05)" : "scale(1)",
          transition: isDragging ? "none" : "transform 0.2s ease",
          width: isMobile ? "200px" : "280px",
        }}
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
      >
        <Card
          className={`shadow-lg relative ${isSelected ? "ring-2 ring-green-500" : ""} ${isDragging ? "shadow-2xl" : ""}`}
        >
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <ImageIcon className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-gray-600">Image Node</span>
            </div>

            <div className="space-y-3">
              {node.imageUrl ? (
                <div className="w-full h-32 bg-gray-100 rounded border overflow-hidden">
                  <img
                    src={node.imageUrl || "/placeholder.svg"}
                    alt="Generated"
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-full h-32 bg-gray-100 rounded border flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <ImageIcon className="w-8 h-8 mx-auto mb-2" />
                    <p className="text-sm">No image generated</p>
                  </div>
                </div>
              )}

              <div className="text-xs text-gray-600 bg-gray-50 p-2 rounded">
                <strong>Prompt:</strong> {node.prompt || "Enter generation prompt..."}
              </div>

              <Button
                size="sm"
                className="w-full"
                variant="outline"
                onClick={(e) => {
                  e.stopPropagation()
                  // Add AI generation logic here
                  console.log("Generate image with prompt:", node.prompt)
                }}
              >
                <Sparkles className="w-3 h-3 mr-1" />
                Generate Image
              </Button>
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
  },
)

ImageNode.displayName = "ImageNode"

