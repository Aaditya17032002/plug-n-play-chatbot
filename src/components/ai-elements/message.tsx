'use client'

import * as React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'

interface MessageProps {
  children: React.ReactNode
  from: 'user' | 'assistant'
  className?: string
}

export function Message({ children, from, className }: MessageProps) {
  return (
    <div
      className={cn(
        'flex gap-3 p-4',
        from === 'user' ? 'flex-row-reverse' : 'flex-row',
        className
      )}
    >
      <MessageAvatar from={from} />
      <div className={cn('flex-1', from === 'user' ? 'text-right' : 'text-left')}>
        {children}
      </div>
    </div>
  )
}

interface MessageAvatarProps {
  from: 'user' | 'assistant'
  className?: string
}

export function MessageAvatar({ from, className }: MessageAvatarProps) {
  return (
    <Avatar className={cn('h-8 w-8', className)}>
      <AvatarImage 
        src={from === 'user' ? '/image.png' : '/robot.png'} 
        alt={from === 'user' ? 'User Avatar' : 'AI Assistant Avatar'} 
      />
      <AvatarFallback className={cn(
        'text-xs font-medium',
        from === 'user' 
          ? 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300' 
          : 'bg-gradient-to-br from-purple-400 to-indigo-600 text-white'
      )}>
        {from === 'user' ? '👤' : '🤖'}
      </AvatarFallback>
    </Avatar>
  )
}

interface MessageContentProps {
  children: React.ReactNode
  className?: string
  from?: 'user' | 'assistant'
}

export function MessageContent({ children, className, from }: MessageContentProps) {
  return (
    <div className={cn(
      'space-y-2',
      from === 'user' && 'bg-muted/70 rounded-lg px-3 py-2',
      className
    )}>
      {children}
    </div>
  )
}