'use client'

import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Play, Settings, Wrench } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ToolParameter {
  name: string
  type: 'string' | 'number' | 'boolean'
  description?: string
  required?: boolean
  defaultValue?: any
}

interface ToolProps {
  name: string
  description?: string
  parameters?: ToolParameter[]
  onExecute?: (params: Record<string, any>) => void
  isLoading?: boolean
  className?: string
}

export function Tool({ 
  name, 
  description, 
  parameters = [], 
  onExecute, 
  isLoading = false,
  className 
}: ToolProps) {
  const [paramValues, setParamValues] = React.useState<Record<string, any>>({})
  const [showParameters, setShowParameters] = React.useState(false)

  const handleExecute = () => {
    onExecute?.(paramValues)
  }

  const handleParameterChange = (paramName: string, value: any) => {
    setParamValues(prev => ({ ...prev, [paramName]: value }))
  }

  return (
    <Card className={cn('w-full', className)}>
      <CardHeader className="flex flex-row items-center space-y-0 pb-2">
        <div className="flex items-center space-x-2 flex-1">
          <Wrench className="h-5 w-5" />
          <CardTitle className="text-base">{name}</CardTitle>
        </div>
        <div className="flex items-center space-x-2">
          {parameters.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowParameters(!showParameters)}
            >
              <Settings className="h-4 w-4" />
            </Button>
          )}
          <Button
            size="sm"
            onClick={handleExecute}
            disabled={isLoading}
          >
            <Play className="h-4 w-4 mr-2" />
            {isLoading ? 'Running...' : 'Execute'}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {description && (
          <p className="text-sm text-muted-foreground mb-4">{description}</p>
        )}
        
        {showParameters && parameters.length > 0 && (
          <div className="space-y-4 border-t pt-4">
            <h4 className="text-sm font-medium">Parameters</h4>
            {parameters.map((param) => (
              <div key={param.name} className="space-y-2">
                <Label htmlFor={param.name} className="text-sm">
                  {param.name}
                  {param.required && <span className="text-red-500 ml-1">*</span>}
                </Label>
                {param.type === 'boolean' ? (
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={param.name}
                      checked={paramValues[param.name] || false}
                      onChange={(e) => handleParameterChange(param.name, e.target.checked)}
                      className="rounded border-gray-300"
                    />
                    <span className="text-sm text-muted-foreground">
                      {param.description}
                    </span>
                  </div>
                ) : (
                  <>
                    <Input
                      id={param.name}
                      type={param.type === 'number' ? 'number' : 'text'}
                      placeholder={param.defaultValue?.toString()}
                      value={paramValues[param.name] || ''}
                      onChange={(e) => handleParameterChange(param.name, 
                        param.type === 'number' ? parseFloat(e.target.value) : e.target.value
                      )}
                    />
                    {param.description && (
                      <p className="text-xs text-muted-foreground">
                        {param.description}
                      </p>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}