'use client'

import * as React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ExternalLink, Globe, RefreshCw } from 'lucide-react'
import { cn } from '@/lib/utils'

interface WebPreviewProps {
  url: string
  title?: string
  description?: string
  image?: string
  className?: string
}

export function WebPreview({ url, title, description, image, className }: WebPreviewProps) {
  const [isLoading, setIsLoading] = React.useState(false)

  const handleRefresh = () => {
    setIsLoading(true)
    // Simulate refresh
    setTimeout(() => setIsLoading(false), 1000)
  }

  const handleOpenExternal = () => {
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <Card className={cn('w-full max-w-md', className)}>
      <CardHeader className="flex flex-row items-center space-y-0 pb-2">
        <div className="flex items-center space-x-2 flex-1">
          <Globe className="h-4 w-4" />
          <CardTitle className="text-sm font-medium truncate">
            {title || new URL(url).hostname}
          </CardTitle>
        </div>
        <div className="flex items-center space-x-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRefresh}
            disabled={isLoading}
          >
            <RefreshCw className={cn("h-4 w-4", isLoading && "animate-spin")} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleOpenExternal}
          >
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {image && (
          <div className="mb-3">
            <img
              src={image}
              alt={title || 'Preview'}
              className="w-full h-32 object-cover rounded-md"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none'
              }}
            />
          </div>
        )}
        <div className="space-y-2">
          <p className="text-sm text-blue-600 hover:underline cursor-pointer" onClick={handleOpenExternal}>
            {url}
          </p>
          {description && (
            <p className="text-sm text-muted-foreground line-clamp-3">
              {description}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}