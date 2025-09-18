'use client'

import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle, Circle, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'

interface TaskProps {
  title: string
  description?: string
  status: 'pending' | 'in-progress' | 'completed'
  onStatusChange?: (status: 'pending' | 'in-progress' | 'completed') => void
  className?: string
}

export function Task({ title, description, status, onStatusChange, className }: TaskProps) {
  const getStatusIcon = () => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'in-progress':
        return <Clock className="h-5 w-5 text-yellow-500" />
      default:
        return <Circle className="h-5 w-5 text-gray-400" />
    }
  }

  const getStatusText = () => {
    switch (status) {
      case 'completed':
        return 'Completed'
      case 'in-progress':
        return 'In Progress'
      default:
        return 'Pending'
    }
  }

  return (
    <Card className={cn('w-full', className)}>
      <CardHeader className="flex flex-row items-center space-y-0 pb-2">
        <div className="flex items-center space-x-2 flex-1">
          {getStatusIcon()}
          <CardTitle className="text-base">{title}</CardTitle>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-muted-foreground">{getStatusText()}</span>
          {onStatusChange && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                const nextStatus = status === 'pending' ? 'in-progress' : 
                                status === 'in-progress' ? 'completed' : 'pending'
                onStatusChange(nextStatus)
              }}
            >
              Update
            </Button>
          )}
        </div>
      </CardHeader>
      {description && (
        <CardContent>
          <p className="text-sm text-muted-foreground">{description}</p>
        </CardContent>
      )}
    </Card>
  )
}