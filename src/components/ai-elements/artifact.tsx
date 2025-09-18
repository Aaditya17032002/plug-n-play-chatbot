'use client'

import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { CodeBlock } from './code-block'
import { Eye, Code, Download } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ArtifactProps {
  title: string
  type: 'code' | 'html' | 'react' | 'text'
  content: string
  preview?: React.ReactNode
  className?: string
}

export function Artifact({ title, type, content, preview, className }: ArtifactProps) {
  const [activeTab, setActiveTab] = React.useState(preview ? 'preview' : 'code')

  const downloadContent = () => {
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${title.toLowerCase().replace(/\s+/g, '-')}.${getFileExtension(type)}`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const getFileExtension = (type: string) => {
    switch (type) {
      case 'html': return 'html'
      case 'react': return 'jsx'
      case 'code': return 'js'
      default: return 'txt'
    }
  }

  return (
    <Card className={cn('w-full max-w-4xl', className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
        <Button variant="ghost" size="sm" onClick={downloadContent}>
          <Download className="h-4 w-4 mr-2" />
          Download
        </Button>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            {preview && (
              <TabsTrigger value="preview">
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </TabsTrigger>
            )}
            <TabsTrigger value="code">
              <Code className="h-4 w-4 mr-2" />
              Code
            </TabsTrigger>
          </TabsList>
          {preview && (
            <TabsContent value="preview" className="mt-4">
              <div className="border rounded-lg p-4 bg-background">
                {preview}
              </div>
            </TabsContent>
          )}
          <TabsContent value="code" className="mt-4">
            <CodeBlock language={type}>
              {content}
            </CodeBlock>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}