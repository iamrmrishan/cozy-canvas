"use client"

import type React from "react"

import { memo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Video, Sparkles, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { NodeData } from "@/app/page"
import { ConnectionHandle } from "../connetion-handle"

interface VideoNodeProps {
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

export const VideoNode = memo(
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
  }: VideoNodeProps) => {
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
          className={`shadow-lg relative ${isSelected ? "ring-2 ring-purple-500" : ""} ${isDragging ? "shadow-2xl" : ""}`}
        >
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Video className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-medium text-gray-600">Video Node</span>
            </div>

            <div className="space-y-3">
              {node.videoUrl ? (
                <div className="w-full h-32 bg-gray-100 rounded border overflow-hidden relative">
                  <video src={node.videoUrl} className="w-full h-full object-cover" controls={false} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Play className="w-8 h-8 text-white bg-black bg-opacity-50 rounded-full p-1" />
                  </div>
                </div>
              ) : (
                <div className="w-full h-32 bg-gray-100 rounded border flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <Video className="w-8 h-8 mx-auto mb-2" />
                    <p className="text-sm">No video generated</p>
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
                  console.log("Generate video with prompt:", node.prompt)
                }}
              >
                <Sparkles className="w-3 h-3 mr-1" />
                Generate Video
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

VideoNode.displayName = "VideoNode"

