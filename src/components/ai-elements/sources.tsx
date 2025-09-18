'use client'

import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ExternalLink, FileText, Globe } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Source {
  title: string
  url: string
  type?: 'web' | 'document' | 'api'
  description?: string
}

interface SourcesProps {
  sources: Source[]
  className?: string
}

export function Sources({ sources, className }: SourcesProps) {
  const getSourceIcon = (type?: string) => {
    switch (type) {
      case 'document':
        return <FileText className="h-4 w-4" />
      case 'api':
        return <ExternalLink className="h-4 w-4" />
      default:
        return <Globe className="h-4 w-4" />
    }
  }

  if (sources.length === 0) return null

  return (
    <Card className={cn('w-full', className)}>
      <CardHeader>
        <CardTitle className="text-sm font-medium">Sources</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {sources.map((source, index) => (
            <div key={index} className="flex items-start space-x-3">
              {getSourceIcon(source.type)}
              <div className="flex-1 min-w-0">
                <Button
                  variant="link"
                  className="h-auto p-0 text-sm font-medium text-left justify-start"
                  onClick={() => window.open(source.url, '_blank')}
                >
                  {source.title}
                </Button>
                {source.description && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {source.description}
                  </p>
                )}
              </div>
              <ExternalLink className="h-3 w-3 text-muted-foreground flex-shrink-0" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}