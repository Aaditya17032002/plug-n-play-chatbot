'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

interface ConversationProps {
  children: React.ReactNode
  className?: string
}

export function Conversation({ children, className }: ConversationProps) {
  return (
    <div className={cn('flex flex-col space-y-2 overflow-y-auto', className)}>
      {children}
    </div>
  )
}