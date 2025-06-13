"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import {Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import type { NodeData } from "@/app/page"

interface NodePropertiesPanelProps {
  selectedNode: NodeData | null
  onUpdateNode: (nodeId: string, updates: Partial<NodeData>) => void
}

export function NodePropertiesPanel({ selectedNode, onUpdateNode }: NodePropertiesPanelProps) {
  if (!selectedNode) {
    return (
      <div className="p-6">
        <Card>
          <CardContent className="p-6 text-center text-gray-500">
            <p>Select a node to edit its properties</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const updateData = (updates: Partial<NodeData>) => {
    onUpdateNode(selectedNode.id, updates)
  }

  const updateStyle = (styleUpdates: Partial<NodeData["style"]>) => {
    updateData({
      style: { ...selectedNode.style, ...styleUpdates },
    })
  }

  return (
    <div className="p-6 space-y-6 h-full overflow-y-auto">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg capitalize">{selectedNode.type} Node Properties</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Common Properties */}
          <div className="space-y-2">
            <Label htmlFor="node-id">Node ID</Label>
            <Input id="node-id" value={selectedNode.id} disabled className="bg-gray-50" />
          </div>

          <Separator />

          {/* Text Node Properties */}
          {selectedNode.type === "text" && (
            <>
              <div className="space-y-2">
                <Label htmlFor="content">Content</Label>
                <Textarea
                  id="content"
                  value={selectedNode.content || ""}
                  onChange={(e) => updateData({ content: e.target.value })}
                  placeholder="Enter text content..."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label>Font Size: {selectedNode.style?.fontSize || 16}px</Label>
                <Slider
                  value={[selectedNode.style?.fontSize || 16]}
                  onValueChange={([value]) => updateStyle({ fontSize: value })}
                  min={8}
                  max={72}
                  step={1}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="font-weight">Font Weight</Label>
                <Select
                  value={selectedNode.style?.fontWeight || "normal"}
                  onValueChange={(value) => updateStyle({ fontWeight: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="bold">Bold</SelectItem>
                    <SelectItem value="lighter">Light</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="text-color">Text Color</Label>
                  <Input
                    id="text-color"
                    type="color"
                    value={selectedNode.style?.color || "#000000"}
                    onChange={(e) => updateStyle({ color: e.target.value })}
                    className="h-10"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bg-color">Background</Label>
                  <Input
                    id="bg-color"
                    type="color"
                    value={selectedNode.style?.backgroundColor || "#ffffff"}
                    onChange={(e) => updateStyle({ backgroundColor: e.target.value })}
                    className="h-10"
                  />
                </div>
              </div>
            </>
          )}

          {/* Image/Video Node Properties */}
          {(selectedNode.type === "image" || selectedNode.type === "video") && (
            <>
              <div className="space-y-2">
                <Label htmlFor="prompt">Generation Prompt</Label>
                <Textarea
                  id="prompt"
                  value={selectedNode.prompt || ""}
                  onChange={(e) => updateData({ prompt: e.target.value })}
                  placeholder={`Enter prompt for ${selectedNode.type} generation...`}
                  rows={3}
                />
              </div>

              {selectedNode.type === "image" && (
                <div className="space-y-2">
                  <Label htmlFor="image-url">Image URL (Optional)</Label>
                  <Input
                    id="image-url"
                    value={selectedNode.imageUrl || ""}
                    onChange={(e) => updateData({ imageUrl: e.target.value })}
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
              )}

              {selectedNode.type === "video" && (
                <div className="space-y-2">
                  <Label htmlFor="video-url">Video URL (Optional)</Label>
                  <Input
                    id="video-url"
                    value={selectedNode.videoUrl || ""}
                    onChange={(e) => updateData({ videoUrl: e.target.value })}
                    placeholder="https://example.com/video.mp4"
                  />
                </div>
              )}
            </>
          )}

          <Separator />

          {/* Position Properties */}
          <div className="space-y-2">
            <Label>Position</Label>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label htmlFor="pos-x" className="text-xs">
                  X
                </Label>
                <Input
                  id="pos-x"
                  type="number"
                  value={Math.round(selectedNode.position.x)}
                  onChange={(e) => {
                    const newPosition = { ...selectedNode.position, x: Number.parseInt(e.target.value) || 0 }
                    updateData({ position: newPosition })
                  }}
                  className="text-xs"
                />
              </div>
              <div>
                <Label htmlFor="pos-y" className="text-xs">
                  Y
                </Label>
                <Input
                  id="pos-y"
                  type="number"
                  value={Math.round(selectedNode.position.y)}
                  onChange={(e) => {
                    const newPosition = { ...selectedNode.position, y: Number.parseInt(e.target.value) || 0 }
                    updateData({ position: newPosition })
                  }}
                  className="text-xs"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
