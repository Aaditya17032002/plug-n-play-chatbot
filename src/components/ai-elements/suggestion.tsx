'use client'

import * as React from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface SuggestionProps {
  children: React.ReactNode
  onClick?: () => void
  className?: string
}

export function Suggestion({ children, onClick, className }: SuggestionProps) {
  return (
    <Button
      variant="outline"
      className={cn('h-auto p-3 text-left justify-start whitespace-normal', className)}
      onClick={onClick}
    >
      {children}
    </Button>
  )
}

interface SuggestionsProps {
  suggestions: string[]
  onSuggestionClick?: (suggestion: string) => void
  className?: string
}

export function Suggestions({ suggestions, onSuggestionClick, className }: SuggestionsProps) {
  return (
    <div className={cn('grid grid-cols-1 sm:grid-cols-2 gap-2 p-4', className)}>
      {suggestions.map((suggestion, index) => (
        <Suggestion
          key={index}
          onClick={() => onSuggestionClick?.(suggestion)}
        >
          {suggestion}
        </Suggestion>
      ))}
    </div>
  )
}