import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ImageIcon, Type, Video, Plus } from "lucide-react"

interface NodeToolbarProps {
  onAddNode: (type: "text" | "image" | "video") => void
}

export function NodeToolbar({ onAddNode }: NodeToolbarProps) {
  return (
    <>
      {/* Mobile View */}
      <div className="flex gap-2 rounded-full shadow-lg p-2 md:hidden">
        <Button
          size="icon"
          variant="outline"
          onClick={() => onAddNode("text")}
          className="rounded-full h-12 w-12"
        >
          <Type className="h-5 w-5" />
        </Button>
        <Button
          size="icon"
          variant="outline"
          onClick={() => onAddNode("image")}
          className="rounded-full h-12 w-12"
        >
          <ImageIcon className="h-5 w-5" />
        </Button>
        <Button
          size="icon"
          variant="outline"
          onClick={() => onAddNode("video")}
          className="rounded-full h-12 w-12"
        >
          <Video className="h-5 w-5" />
        </Button>
      </div>

      {/* Desktop & Tablet View */}
      <Card className="hidden md:block shadow-lg">
        <CardContent className="p-3">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-sm font-medium text-gray-600">
              <Plus className="w-4 h-4" />
              Add Node:
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => onAddNode("text")}
              className="flex items-center gap-1"
            >
              <Type className="w-3 h-3" />
              Text
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => onAddNode("image")}
              className="flex items-center gap-1"
            >
              <ImageIcon className="w-3 h-3" />
              Image
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => onAddNode("video")}
              className="flex items-center gap-1"
            >
              <Video className="w-3 h-3" />
              Video
            </Button>
          </div>
        </CardContent>
      </Card>
    </>
  )
}


