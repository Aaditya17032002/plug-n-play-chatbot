'use client'

import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { GitBranch, ChevronDown, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface BranchOption {
  id: string
  title: string
  content: React.ReactNode
}

interface BranchProps {
  title: string
  options: BranchOption[]
  selectedOptionId?: string
  onOptionSelect?: (optionId: string) => void
  className?: string
}

export function Branch({ 
  title, 
  options, 
  selectedOptionId, 
  onOptionSelect, 
  className 
}: BranchProps) {
  const [expandedOptions, setExpandedOptions] = React.useState<Set<string>>(new Set())

  const toggleExpanded = (optionId: string) => {
    const newExpanded = new Set(expandedOptions)
    if (newExpanded.has(optionId)) {
      newExpanded.delete(optionId)
    } else {
      newExpanded.add(optionId)
    }
    setExpandedOptions(newExpanded)
  }

  return (
    <Card className={cn('w-full', className)}>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-base">
          <GitBranch className="h-4 w-4" />
          <span>{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {options.map((option) => {
            const isExpanded = expandedOptions.has(option.id)
            const isSelected = selectedOptionId === option.id
            
            return (
              <div key={option.id} className="border rounded-lg">
                <div className="flex items-center p-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-auto p-0 mr-2"
                    onClick={() => toggleExpanded(option.id)}
                  >
                    {isExpanded ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </Button>
                  <div className="flex-1">
                    <Button
                      variant={isSelected ? "default" : "ghost"}
                      className="h-auto p-0 text-left justify-start font-medium"
                      onClick={() => onOptionSelect?.(option.id)}
                    >
                      {option.title}
                    </Button>
                  </div>
                </div>
                {isExpanded && (
                  <div className="px-3 pb-3 border-t">
                    <div className="pt-3">
                      {option.content}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}