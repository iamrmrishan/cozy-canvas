"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MousePointer, ArrowRight, Zap, Link } from "lucide-react"

interface WelcomeGuideProps {
  onClose: () => void
}

export function WelcomeGuide({ onClose }: WelcomeGuideProps) {
  return (
    <Card className="w-[90%] max-w-[600px]">
      <CardHeader className="bg-gradient-to-r">
        <CardTitle className="text-2xl">Welcome to AI Media Workflow</CardTitle>
        <CardDescription>Learn how to create powerful media generation workflows</CardDescription>
      </CardHeader>
      <Tabs defaultValue="basics">
        <TabsList className="grid grid-cols-3 mx-4 mt-4">
          <TabsTrigger value="basics">Basics</TabsTrigger>
          <TabsTrigger value="nodes">Nodes</TabsTrigger>
          <TabsTrigger value="connections">Connections</TabsTrigger>
        </TabsList>
        <CardContent className="pt-4 pb-0">
          <TabsContent value="basics">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-blue-100 p-2 rounded-full">
                  <MousePointer className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium">Navigate the Canvas</h3>
                  <p className="text-sm text-gray-600">
                    Click and drag nodes to position them. Select a node to edit its properties in the panel.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-green-100 p-2 rounded-full">
                  <Zap className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-medium">Add New Nodes</h3>
                  <p className="text-sm text-gray-600">
                    Use the toolbar to add text, image, or video nodes to your workflow.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-purple-100 p-2 rounded-full">
                  <ArrowRight className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-medium">Build Your Flow</h3>
                  <p className="text-sm text-gray-600">
                    Connect nodes to create a workflow that processes media in sequence.
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="nodes">
            <div className="space-y-4">
              <div className="p-3 border rounded-md bg-blue-50">
                <h3 className="font-medium text-blue-700">Text Nodes</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Create and format text content. Use these for prompts, instructions, or captions.
                </p>
              </div>
              <div className="p-3 border rounded-md bg-green-50">
                <h3 className="font-medium text-green-700">Image Nodes</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Generate AI images from prompts. Connect to text nodes to use their content as prompts.
                </p>
              </div>
              <div className="p-3 border rounded-md bg-purple-50">
                <h3 className="font-medium text-purple-700">Video Nodes</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Create AI videos from prompts or use connected image nodes as source material.
                </p>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="connections">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-blue-100 p-2 rounded-full">
                  <Link className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium">Creating Connections</h3>
                  <p className="text-sm text-gray-600">
                    Click on a green handle (output) and then click on a blue handle (input) of another node to create a
                    connection.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-green-500"></div>
                  <p className="text-sm">Green handles are outputs (sources)</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                  <p className="text-sm">Blue handles are inputs (targets)</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 italic">Tip: Click on any connection line to delete it.</p>
            </div>
          </TabsContent>
        </CardContent>
        <CardFooter className="flex justify-between pt-4">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button onClick={onClose}>Get Started</Button>
        </CardFooter>
      </Tabs>
    </Card>
  )
}
