'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

interface ResponseProps {
  children: React.ReactNode
  className?: string
}

export function Response({ children, className }: ResponseProps) {
  return (
    <div className={cn('prose prose-sm max-w-none', className)}>
      {children}
    </div>
  )
}