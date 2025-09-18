'use client'

import * as React from 'react'
import ReactMarkdown from 'react-markdown'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Message, MessageContent } from '@/components/ai-elements/message'
import { Response } from '@/components/ai-elements/response'
import { PromptInput } from '@/components/ai-elements/prompt-input'
import { Conversation } from '@/components/ai-elements/conversation'
import { Actions } from '@/components/ai-elements/actions'
import { Loader } from '@/components/ai-elements/loader'
import { Suggestions } from '@/components/ai-elements/suggestion'
import { Artifact } from '@/components/ai-elements/artifact'
import { CodeBlock } from '@/components/ai-elements/code-block'
import { Sources } from '@/components/ai-elements/sources'
import { Task } from '@/components/ai-elements/task'
import { Tool } from '@/components/ai-elements/tool'
import { WebPreview } from '@/components/ai-elements/web-preview'
import { Branch } from '@/components/ai-elements/branch'
import { MessageCircle, Minimize2, Maximize2, X, Plus, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ChatbotProps {
  className?: string
}

export function Chatbot({ className }: ChatbotProps) {
  const [isOpen, setIsOpen] = React.useState(false)
  const [isMinimized, setIsMinimized] = React.useState(false)
  const [isFullscreen, setIsFullscreen] = React.useState(false)
  const [conversations, setConversations] = React.useState<Array<{id: string, title: string, messages: Array<{id: string, role: 'user' | 'assistant', content: string}>}>>([{ id: '1', title: 'New Chat', messages: [] }])
  const [activeConversationId, setActiveConversationId] = React.useState('1')
  
  const [inputValue, setInputValue] = React.useState('')
  
  // Get current conversation messages
  const currentConversation = conversations.find(c => c.id === activeConversationId)
  const messages = currentConversation?.messages || []
  const [status, setStatus] = React.useState<'idle' | 'submitted' | 'streaming' | 'completed'>('idle')
  const [streamingMessageId, setStreamingMessageId] = React.useState<string | null>(null)
  
  // Custom streaming function
  const streamText = (text: string, messageId: string) => {
    let index = 0
    const interval = setInterval(() => {
      if (index < text.length) {
        const char = text[index]
        setConversations(prev => 
          prev.map(conv => 
            conv.id === activeConversationId
              ? {
                  ...conv,
                  messages: conv.messages.map(msg => 
                    msg.id === messageId 
                      ? { ...msg, content: text.substring(0, index + 1) }
                      : msg
                  )
                }
              : conv
          )
        )
        index++
      } else {
        clearInterval(interval)
        setStreamingMessageId(null)
        setStatus('completed')
      }
    }, 30) // Adjust speed as needed (30ms per character)
  }

  const suggestions = [
    "Help me write a React component",
    "Explain how async/await works", 
    "Create a simple HTML form",
    "What are the best practices for API design?",
    "Show me a code example with syntax highlighting",
    "Create an artifact with preview functionality"
  ]

  // Example data for demonstrating AI elements
  const exampleSources = [
    {
      title: "React Documentation",
      url: "https://react.dev",
      type: "web" as const,
      description: "Official React documentation"
    },
    {
      title: "MDN Web Docs",
      url: "https://developer.mozilla.org",
      type: "web" as const,
      description: "Web development resources"
    }
  ]

  const exampleTools = [
    {
      name: "Code Formatter",
      description: "Format and beautify your code",
      parameters: [
        { name: "language", type: "string" as const, required: true, description: "Programming language" },
        { name: "indent", type: "number" as const, defaultValue: 2, description: "Indentation size" }
      ]
    }
  ]

  const handleSuggestionClick = (suggestion: string) => {
    console.log('Suggestion clicked:', suggestion)
    // Automatically submit when a suggestion is clicked (input will be cleared in submitMessage)
    submitMessage(suggestion)
  }

  const submitMessage = async (messageContent: string) => {
    const content = messageContent.trim()
    console.log('Submitting message:', content)
    
    if (!content) {
      console.error('Cannot submit - content is empty')
      return
    }

    setStatus('submitted')
    
    // Clear input box immediately when user submits
    setInputValue('')
    
    // Add user message immediately
    const userMessageId = Date.now().toString()
    const userMessage = {
      id: userMessageId,
      role: 'user' as const,
      content: content
    }
    
    setConversations(prev => 
      prev.map(conv => 
        conv.id === activeConversationId
          ? { ...conv, messages: [...conv.messages, userMessage] }
          : conv
      )
    )

    try {
      // Build the complete message history including the new user message
      const currentMessages = currentConversation?.messages || []
      const allMessages = [...currentMessages, userMessage].map(msg => ({
        role: msg.role,
        content: msg.content
      }))
      
      console.log('Sending to API:', JSON.stringify({ messages: allMessages }, null, 2))
      
      // Call your custom API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: allMessages
        }),
      })

      const data = await response.json()
      
      if (data.success) {
        // Add assistant message and start streaming
        const assistantMessageId = data.messageId
        const assistantMessage = {
          id: assistantMessageId,
          role: 'assistant' as const,
          content: ''
        }
        
        setConversations(prev => 
          prev.map(conv => 
            conv.id === activeConversationId
              ? { ...conv, messages: [...conv.messages, assistantMessage] }
              : conv
          )
        )
        setStreamingMessageId(assistantMessageId)
        setStatus('streaming')
        
        // Start streaming the response
        streamText(data.message, assistantMessageId)
      } else {
        console.error('API Error:', data)
      }
    } catch (error) {
      console.error('Error sending message:', error)
    } finally {
      if (status === 'submitted') {
        setStatus('idle')
      }
    }
  }

  const handleCustomSubmit = async (e?: React.FormEvent) => {
    console.log('Submit clicked, input:', inputValue)
    if (e) {
      e.preventDefault()
    }
    
    await submitMessage(inputValue)
    // Input is now cleared in submitMessage function
  }

  const createNewConversation = () => {
    const newId = Date.now().toString()
    const newConversation = {
      id: newId,
      title: 'New Chat',
      messages: []
    }
    setConversations(prev => [...prev, newConversation])
    setActiveConversationId(newId)
  }

  const deleteConversation = (conversationId: string) => {
    if (conversations.length <= 1) return // Keep at least one conversation
    
    setConversations(prev => prev.filter(c => c.id !== conversationId))
    
    if (activeConversationId === conversationId) {
      const remainingConversations = conversations.filter(c => c.id !== conversationId)
      setActiveConversationId(remainingConversations[0]?.id || '')
    }
  }

  const renderMessageContent = (content: string, role: string) => {
    // For assistant messages, use ReactMarkdown to render markdown
    if (role === 'assistant') {
      return (
        <div className="prose max-w-none text-sm break-words overflow-hidden">
          <ReactMarkdown
            components={{
              // Custom code block rendering
              code: ({ node, inline, className, children, ...props }) => {
                const match = /language-(\w+)/.exec(className || '')
                const language = match ? match[1] : ''
                
                if (!inline && language) {
                  // Check if this should be rendered as an artifact
                  if (language === 'html' || language === 'react' || language === 'jsx') {
                    return (
                      <Artifact
                        title={`${language.toUpperCase()} Component`}
                        type={language as 'html' | 'react'}
                        content={String(children).replace(/\n$/, '')}
                        preview={language === 'html' ? <div dangerouslySetInnerHTML={{ __html: String(children) }} /> : undefined}
                      />
                    )
                  }
                  
                  return (
                    <CodeBlock language={language}>
                      {String(children).replace(/\n$/, '')}
                    </CodeBlock>
                  )
                }
                
                // Inline code - use default styling from CSS
                return (
                  <code className={className} {...props}>
                    {children}
                  </code>
                )
              }
            }}
          >
            {content}
          </ReactMarkdown>
        </div>
      )
    }
    
    // For user messages, render as simple text
    return <Response>{content}</Response>
  }

  const renderMessage = (message: {id: string, role: 'user' | 'assistant', content: string}) => {
    // Use the simplified message structure
    return renderMessageContent(message.content || '', message.role)
  }

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className={cn(
          'fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg z-50',
          className
        )}
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    )
  }

  return (
    <>
    <Card 
      className={cn(
        'fixed bottom-6 right-6 z-50 shadow-2xl transition-all duration-300',
        isMinimized ? 'w-80 h-14' : 'w-96 h-[600px] max-w-[calc(100vw-3rem)]',
        className
      )}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 p-4 border-b">
        <div className="flex items-center space-x-2">
          <MessageCircle className="h-5 w-5" />
          <h3 className="font-semibold">AI Assistant</h3>
        </div>
        <div className="flex items-center space-x-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsFullscreen(true)}
            title="Maximize"
          >
            <Maximize2 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsMinimized(!isMinimized)}
            title={isMinimized ? "Expand" : "Minimize"}
          >
            {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsOpen(false)}
            title="Close"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      
      {!isMinimized && (
        <CardContent className="flex flex-col p-0" style={{ height: 'calc(600px - 60px)' }}>
          <div className="flex-1 overflow-hidden">
            <Conversation className="h-full p-4 overflow-y-auto overflow-x-hidden">
              {messages.length === 0 && (
                <div className="text-center py-8">
                  <MessageCircle className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="font-semibold mb-2">Welcome to AI Assistant</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    I'm here to help you with coding, writing, and answering questions.
                  </p>
                  <Suggestions 
                    suggestions={suggestions}
                    onSuggestionClick={handleSuggestionClick}
                  />
                  
                  {/* Debug test button */}
                  <Button 
                    onClick={() => {
                      console.log('Test button clicked')
                      submitMessage('Hello, this is a test message!')
                    }}
                    className="mt-4"
                    disabled={status === 'submitted' || status === 'streaming'}
                  >
                    Test Message (Debug)
                  </Button>
                  
                  {/* Showcase AI Elements */}
                  <div className="mt-6 space-y-4">
                    <h4 className="text-sm font-medium text-muted-foreground">AI Elements Showcase</h4>
                    
                    <Sources sources={exampleSources} />
                    
                    <Task
                      title="Example Task"
                      description="This demonstrates the task component"
                      status="in-progress"
                    />
                    
                    <Tool
                      name={exampleTools[0].name}
                      description={exampleTools[0].description}
                      parameters={exampleTools[0].parameters}
                      onExecute={(params) => console.log('Tool executed with params:', params)}
                    />
                    
                    <WebPreview
                      url="https://ai-sdk.dev"
                      title="AI SDK Documentation"
                      description="The AI SDK documentation site with comprehensive guides and examples."
                    />
                  </div>
                </div>
              )}
              
              {messages.map((message) => (
                <div key={message.id} className="group">
                  <Message from={message.role as 'user' | 'assistant'}>
                    <MessageContent from={message.role as 'user' | 'assistant'}>
                      {renderMessage(message)}
                    </MessageContent>
                    {message.role === 'assistant' && (
                      <Actions
                        onLike={() => console.log('Liked')}
                        onDislike={() => console.log('Disliked')}
                        onRetry={() => {
                          // Remove the last assistant message and retry
                          const lastUserMessage = messages.filter(m => m.role === 'user').pop()
                          if (lastUserMessage) {
                            setConversations(prev => 
                              prev.map(conv => 
                                conv.id === activeConversationId
                                  ? { ...conv, messages: conv.messages.filter(m => m.id !== message.id) }
                                  : conv
                              )
                            )
                            submitMessage(lastUserMessage.content)
                          }
                        }}
                        onCopy={() => {
                          navigator.clipboard.writeText(message.content || '')
                        }}
                        onShare={() => console.log('Shared')}
                      />
                    )}
                  </Message>
                </div>
              ))}
              
              {status === 'submitted' && (
                <Message from="assistant">
                  <MessageContent from="assistant">
                    <Loader />
                  </MessageContent>
                </Message>
              )}
            </Conversation>
          </div>
          
          <div className="flex-shrink-0">
            <PromptInput
              value={inputValue}
              onChange={(value) => {
                console.log('Input changed:', value)
                setInputValue(value)
              }}
              onSubmit={handleCustomSubmit}
              disabled={status === 'submitted' || status === 'streaming'}
              placeholder="Ask me anything..."
            />
          </div>
        </CardContent>
      )}
    </Card>
    
    {/* Fullscreen Modal */}
    {isFullscreen && (
      <div className="fixed inset-0 z-50 bg-background flex flex-col">
        {/* Fullscreen Header */}
        <div className="flex items-center justify-between p-4 border-b bg-card">
          <div className="flex items-center space-x-4">
            <MessageCircle className="h-6 w-6" />
            <h1 className="text-xl font-semibold">AI Assistant</h1>
          </div>
          <div className="flex items-center space-x-2">
            <Button onClick={createNewConversation} variant="outline" size="sm">
              <Plus className="h-4 w-4 mr-2" />
              New Chat
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsFullscreen(false)}
              title="Exit Fullscreen"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>
        
        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar with conversation history */}
          <div className="w-80 border-r bg-card/50 flex flex-col">
            <div className="p-4 border-b">
              <h2 className="font-medium text-sm text-muted-foreground">Conversations</h2>
            </div>
            <ScrollArea className="flex-1 p-2">
              {conversations.map((conv) => (
                <div
                  key={conv.id}
                  className={cn(
                    "flex items-center justify-between p-3 rounded-lg cursor-pointer hover:bg-accent/50 mb-1 group",
                    activeConversationId === conv.id && "bg-accent"
                  )}
                  onClick={() => setActiveConversationId(conv.id)}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {conv.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {conv.messages.length} messages
                    </p>
                  </div>
                  {conversations.length > 1 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="opacity-0 group-hover:opacity-100 h-8 w-8 p-0"
                      onClick={(e) => {
                        e.stopPropagation()
                        deleteConversation(conv.id)
                      }}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  )}
                </div>
              ))}
            </ScrollArea>
          </div>
          
          {/* Main chat area */}
          <div className="flex-1 flex flex-col">
            <div className="flex-1 overflow-hidden">
              <Conversation className="h-full p-6 overflow-y-auto overflow-x-hidden max-w-4xl mx-auto">
                {messages.length === 0 && (
                  <div className="text-center py-12">
                    <MessageCircle className="h-16 w-16 mx-auto mb-6 text-muted-foreground" />
                    <h3 className="text-lg font-semibold mb-3">Welcome to AI Assistant</h3>
                    <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                      I'm here to help you with coding, writing, and answering questions. Start a conversation below.
                    </p>
                    <Suggestions 
                      suggestions={suggestions}
                      onSuggestionClick={handleSuggestionClick}
                    />
                  </div>
                )}
                
                {messages.map((message) => (
                  <div key={message.id} className="group max-w-4xl mx-auto">
                    <Message from={message.role as 'user' | 'assistant'}>
                      <MessageContent from={message.role as 'user' | 'assistant'}>
                        <div className="max-w-none break-words overflow-hidden">
                          {renderMessage(message)}
                        </div>
                      </MessageContent>
                      {message.role === 'assistant' && (
                        <Actions
                          onLike={() => console.log('Liked')}
                          onDislike={() => console.log('Disliked')}
                          onRetry={() => {
                            const lastUserMessage = messages.filter(m => m.role === 'user').pop()
                            if (lastUserMessage) {
                              setConversations(prev => 
                                prev.map(conv => 
                                  conv.id === activeConversationId
                                    ? { ...conv, messages: conv.messages.filter(m => m.id !== message.id) }
                                    : conv
                                )
                              )
                              submitMessage(lastUserMessage.content)
                            }
                          }}
                          onCopy={() => {
                            navigator.clipboard.writeText(message.content || '')
                          }}
                          onShare={() => console.log('Shared')}
                        />
                      )}
                    </Message>
                  </div>
                ))}
                
                {status === 'submitted' && (
                  <div className="max-w-4xl mx-auto">
                    <Message from="assistant">
                      <MessageContent from="assistant">
                        <Loader />
                      </MessageContent>
                    </Message>
                  </div>
                )}
              </Conversation>
            </div>
            
            <div className="flex-shrink-0 border-t bg-card/50">
              <div className="max-w-4xl mx-auto p-6">
                <PromptInput
                  value={inputValue}
                  onChange={(value) => setInputValue(value)}
                  onSubmit={handleCustomSubmit}
                  disabled={status === 'submitted' || status === 'streaming'}
                  placeholder="Ask me anything..."
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    )}
  </>
  )
}