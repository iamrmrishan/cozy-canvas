"use client";

import { useState, useEffect, useCallback } from "react";
import { WorkflowCanvas } from "@/components/workflow-canvas";
import { NodePropertiesPanel } from "@/components/node-properties-panel";
import { NodeToolbar } from "@/components/node-toolbar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { PanelRight, Zap } from "lucide-react";
import { useMobile } from "@/hooks/use-mobile";
import { WelcomeGuide } from "@/components/welcome-guide";

// shadcn/ui Dialog imports
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export interface NodeData {
  id: string;
  type: "text" | "image" | "video";
  position: { x: number; y: number };
  content?: string;
  style?: {
    fontSize?: number;
    fontWeight?: string;
    color?: string;
    backgroundColor?: string;
  };
  imageUrl?: string;
  videoUrl?: string;
  prompt?: string;
}

export interface Connection {
  id: string;
  sourceId: string;
  targetId: string;
  sourceHandle: string;
  targetHandle: string;
}

// Demo workflow with example nodes
const initialNodes: NodeData[] = [
  {
    id: "text-1",
    type: "text",
    position: { x: 46, y: 35 },
    content: "Start with a prompt",
    style: {
      fontSize: 18,
      fontWeight: "bold",
      color: "#000000",
      backgroundColor: "#ffffff",
    },
  },
  {
    id: "image-1",
    type: "image",
    position: { x: 358, y: 44 },
    prompt: "Generate a beautiful landscape",
  },
  {
    id: "video-1",
    type: "video",
    position: { x: 685, y: 175 },
    prompt: "Create a short animation",
  },
];

// Demo connections
const initialConnections: Connection[] = [
  {
    id: "conn-1",
    sourceId: "text-1",
    targetId: "image-1",
    sourceHandle: "output",
    targetHandle: "input",
  },
];

export default function WorkflowPage() {
  const [nodes, setNodes] = useState<NodeData[]>(initialNodes);
  const [connections, setConnections] =
    useState<Connection[]>(initialConnections);
  const [selectedNode, setSelectedNode] = useState<NodeData | null>(null);
  const [draggedNode, setDraggedNode] = useState<string | null>(null);
  const [showWelcomeGuide, setShowWelcomeGuide] = useState(false);
  const isMobile = useMobile();

  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionStart, setConnectionStart] = useState<{
    nodeId: string;
    handleId: string;
    handleType: "source" | "target";
    position: { x: number; y: number };
  } | null>(null);
  const [tempConnection, setTempConnection] = useState<{
    x: number;
    y: number;
  } | null>(null);

  // Show modal on mount
  useEffect(() => {
    setShowWelcomeGuide(true);
  }, []);

  // Adjust node positions for mobile
  useEffect(() => {
    if (isMobile) {
      setNodes((prev) =>
        prev.map((node, index) => ({
          ...node,
          position: { x: 50, y: 100 + index * 220 },
        }))
      );
    }
  }, [isMobile]);

  const addNode = useCallback(
    (type: "text" | "image" | "video") => {
      const newNode: NodeData = {
        id: `${type}-${Date.now()}`,
        type,
        position: {
          x: isMobile ? 50 : Math.random() * 400 + 100,
          y: isMobile ? 100 + nodes.length * 220 : Math.random() * 400 + 100,
        },
        content: type === "text" ? "New text node" : undefined,
        style:
          type === "text"
            ? {
                fontSize: 16,
                fontWeight: "normal",
                color: "#000000",
                backgroundColor: "#ffffff",
              }
            : undefined,
        prompt: type !== "text" ? `Generate a ${type}` : undefined,
      };
      setNodes((prev) => [...prev, newNode]);
    },
    [nodes.length, isMobile]
  );

  const updateNode = useCallback(
    (nodeId: string, updates: Partial<NodeData>) => {
      setNodes((prev) =>
        prev.map((n) => (n.id === nodeId ? { ...n, ...updates } : n))
      );
      if (selectedNode?.id === nodeId) {
        setSelectedNode((n) => (n ? { ...n, ...updates } : null));
      }
    },
    [selectedNode]
  );

  const moveNode = useCallback(
    (nodeId: string, position: { x: number; y: number }) => {
      setNodes((prev) =>
        prev.map((n) => (n.id === nodeId ? { ...n, position } : n))
      );
      if (selectedNode?.id === nodeId) {
        setSelectedNode((n) => (n ? { ...n, position } : null));
      }
    },
    [selectedNode]
  );

  const selectNode = useCallback((node: NodeData | null) => {
    setSelectedNode(node);
    setShowWelcomeGuide(false);
  }, []);

  const startConnection = useCallback(
    (
      nodeId: string,
      handleId: string,
      handleType: "source" | "target",
      position: { x: number; y: number }
    ) => {
      setIsConnecting(true);
      setConnectionStart({ nodeId, handleId, handleType, position });
      setTempConnection(position);
      setShowWelcomeGuide(false);
    },
    []
  );

  const updateTempConnection = useCallback(
    (position: { x: number; y: number }) => {
      if (isConnecting) setTempConnection(position);
    },
    [isConnecting]
  );

  const completeConnection = useCallback(
    (
      targetNodeId: string,
      targetHandleId: string,
      targetHandleType: "source" | "target"
    ) => {
      if (!connectionStart || !isConnecting) return;
      if (
        connectionStart.nodeId === targetNodeId ||
        connectionStart.handleType === targetHandleType
      ) {
        cancelConnection();
        return;
      }
      const sourceId =
        connectionStart.handleType === "source"
          ? connectionStart.nodeId
          : targetNodeId;
      const targetId =
        connectionStart.handleType === "source"
          ? targetNodeId
          : connectionStart.nodeId;
      const sourceHandle =
        connectionStart.handleType === "source"
          ? connectionStart.handleId
          : targetHandleId;
      const targetHandle =
        connectionStart.handleType === "source"
          ? targetHandleId
          : connectionStart.handleId;
      const exists = connections.some(
        (c) =>
          c.sourceId === sourceId &&
          c.targetId === targetId &&
          c.sourceHandle === sourceHandle &&
          c.targetHandle === targetHandle
      );
      if (!exists) {
        setConnections((prev) => [
          ...prev,
          {
            id: `${sourceId}-${targetId}-${Date.now()}`,
            sourceId,
            targetId,
            sourceHandle,
            targetHandle,
          },
        ]);
      }
      cancelConnection();
    },
    [connectionStart, isConnecting, connections]
  );

  const cancelConnection = useCallback(() => {
    setIsConnecting(false);
    setConnectionStart(null);
    setTempConnection(null);
  }, []);

  const deleteConnection = useCallback((connectionId: string) => {
    setConnections((prev) => prev.filter((c) => c.id !== connectionId));
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <div className="py-8 px-4 md:px-8">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              AI Media Workflow Builder
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              Create powerful AI media generation workflows by connecting text,
              image, and video nodes.
            </p>
            <div className="flex justify-center gap-4">
              <Button
                className="flex items-center gap-2"
                onClick={() => setShowWelcomeGuide(true)}
              >
                <Zap className="w-4 h-4" /> How it works
              </Button>
            </div>
          </div>
        </div>

        {/* Welcome Guide Modal */}
        <Dialog open={showWelcomeGuide} onOpenChange={setShowWelcomeGuide}>
          <DialogContent className="max-w-lg">
            <DialogTitle></DialogTitle>
            <DialogHeader></DialogHeader>
            <WelcomeGuide onClose={() => setShowWelcomeGuide(false)} />
          </DialogContent>
        </Dialog>

        {/* Workflow Editor */}
        <div className="flex-1 flex flex-col md:flex-row relative">
          {/* Canvas */}
          <div className="flex-1 relative h-[60vh] md:h-auto">
            <WorkflowCanvas
              nodes={nodes}
              connections={connections}
              selectedNode={selectedNode}
              onSelectNode={selectNode}
              onMoveNode={moveNode}
              draggedNode={draggedNode}
              setDraggedNode={setDraggedNode}
              isConnecting={isConnecting}
              connectionStart={connectionStart}
              tempConnection={tempConnection}
              onStartConnection={startConnection}
              onUpdateTempConnection={updateTempConnection}
              onCompleteConnection={completeConnection}
              onCancelConnection={cancelConnection}
              onDeleteConnection={deleteConnection}
            />

            {/* Floating Toolbar - Desktop */}
            <div className="absolute top-4 right-4 z-10 hidden md:block">
              <NodeToolbar onAddNode={addNode} />
            </div>

            {/* Floating Toolbar - Mobile (bottom) */}
            <div className="fixed bottom-4 left-0 right-0 z-10 md:hidden">
              <div className="flex justify-center">
                <NodeToolbar onAddNode={addNode} />
              </div>
            </div>
          </div>

          {/* Properties Panel - Desktop */}
          <div className="w-80 border-l hidden md:block">
            <NodePropertiesPanel
              selectedNode={selectedNode}
              onUpdateNode={updateNode}
            />
          </div>

          {/* Properties Panel - Mobile */}
          {isMobile && (
            <div className="fixed bottom-20 right-4 z-20 md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button
                    variant="secondary"
                    size="icon"
                    className="rounded-full shadow-lg"
                  >
                    <PanelRight className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[85vw] sm:w-[385px]">
                  <NodePropertiesPanel
                    selectedNode={selectedNode}
                    onUpdateNode={updateNode}
                  />
                </SheetContent>
              </Sheet>
            </div>
          )}

          {/* Connection Status */}
          {isConnecting && (
            <div className="absolute top-4 right-4 z-10 bg-blue-500 text-white px-3 py-2 rounded-lg shadow-lg">
              <p className="text-sm">
                Click on a handle to complete connection
              </p>
              <p className="text-xs opacity-75">Or click canvas to cancel</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
