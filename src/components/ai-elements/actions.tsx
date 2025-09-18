'use client'

import * as React from 'react'
import { Button } from '@/components/ui/button'
import { ThumbsUp, ThumbsDown, RefreshCw, Copy, Share } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ActionsProps {
  onLike?: () => void
  onDislike?: () => void
  onRetry?: () => void
  onCopy?: () => void
  onShare?: () => void
  className?: string
}

export function Actions({
  onLike,
  onDislike,
  onRetry,
  onCopy,
  onShare,
  className
}: ActionsProps) {
  return (
    <div className={cn('flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity', className)}>
      {onLike && (
        <Button variant="ghost" size="sm" onClick={onLike}>
          <ThumbsUp className="h-3 w-3" />
        </Button>
      )}
      {onDislike && (
        <Button variant="ghost" size="sm" onClick={onDislike}>
          <ThumbsDown className="h-3 w-3" />
        </Button>
      )}
      {onRetry && (
        <Button variant="ghost" size="sm" onClick={onRetry}>
          <RefreshCw className="h-3 w-3" />
        </Button>
      )}
      {onCopy && (
        <Button variant="ghost" size="sm" onClick={onCopy}>
          <Copy className="h-3 w-3" />
        </Button>
      )}
      {onShare && (
        <Button variant="ghost" size="sm" onClick={onShare}>
          <Share className="h-3 w-3" />
        </Button>
      )}
    </div>
  )
}