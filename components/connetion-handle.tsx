"use client"

import type React from "react"
import { useCallback } from "react"

interface ConnectionHandleProps {
  nodeId: string
  handleId: string
  type: "source" | "target"
  position: "top" | "bottom" | "left" | "right"
  onStartConnection: (
    nodeId: string,
    handleId: string,
    handleType: "source" | "target",
    position: { x: number; y: number },
  ) => void
  onCompleteConnection: (nodeId: string, handleId: string, handleType: "source" | "target") => void
  isConnecting: boolean
}

export function ConnectionHandle({
  nodeId,
  handleId,
  type,
  position,
  onStartConnection,
  onCompleteConnection,
  isConnecting,
}: ConnectionHandleProps) {
  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault()
      e.stopPropagation()

      if (!isConnecting) {
        // Start a new connection
        const rect = e.currentTarget.getBoundingClientRect()
        const canvas = document.querySelector('[data-canvas="true"]')
        if (canvas) {
          const canvasRect = canvas.getBoundingClientRect()
          const handlePosition = {
            x: rect.left + rect.width / 2 - canvasRect.left,
            y: rect.top + rect.height / 2 - canvasRect.top,
          }
          onStartConnection(nodeId, handleId, type, handlePosition)
        }
      } else {
        // Complete the connection
        onCompleteConnection(nodeId, handleId, type)
      }
    },
    [nodeId, handleId, type, onStartConnection, onCompleteConnection, isConnecting],
  )

  const getPositionClasses = () => {
    switch (position) {
      case "top":
        return "absolute -top-2 left-1/2 transform -translate-x-1/2"
      case "bottom":
        return "absolute -bottom-2 left-1/2 transform -translate-x-1/2"
      case "left":
        return "absolute top-1/2 -left-2 transform -translate-y-1/2"
      case "right":
        return "absolute top-1/2 -right-2 transform -translate-y-1/2"
      default:
        return ""
    }
  }

  const getTypeColor = () => {
    if (isConnecting) {
      return type === "source" ? "bg-green-400 ring-2 ring-green-300" : "bg-blue-400 ring-2 ring-blue-300"
    }
    return type === "source" ? "bg-green-500 hover:bg-green-600" : "bg-blue-500 hover:bg-blue-600"
  }

  return (
    <div
      className={`${getPositionClasses()} w-4 h-4 rounded-full border-2 border-white cursor-pointer z-20 ${getTypeColor()} ${
        isConnecting ? "scale-125 animate-pulse" : ""
      } transition-all duration-200`}
      onClick={handleClick}
      title={`${type} handle - ${isConnecting ? "Click to connect" : "Click to start connection"}`}
    />
  )
}
