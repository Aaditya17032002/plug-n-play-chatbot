// pages/api/chat.ts
import { google } from '@ai-sdk/google'
import { streamText, convertToModelMessages } from 'ai'
import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method !== 'POST') {
      res.status(405).json({ error: 'Method not allowed' })
      return
    }

    const { messages } = req.body

    // Validate messages
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ 
        success: false, 
        error: 'Invalid messages format - expected array',
        received: typeof messages 
      })
    }

    console.log('Received messages:', JSON.stringify(messages, null, 2))
    console.log('Messages type:', typeof messages)
    console.log('Messages length:', messages?.length)
    console.log('First message:', JSON.stringify(messages?.[0], null, 2))
    
    // Check each message structure
    messages.forEach((msg, index) => {
      console.log(`Message ${index}:`, JSON.stringify(msg, null, 2))
      console.log(`Message ${index} has role:`, msg?.role)
      console.log(`Message ${index} has content:`, msg?.content)
    })

    // Validate message structure before conversion
    const invalidMessages = messages.filter((msg, index) => {
      if (!msg || typeof msg !== 'object') {
        console.error(`Message ${index} is not an object:`, msg)
        return true
      }
      if (!msg.role || !['user', 'assistant'].includes(msg.role)) {
        console.error(`Message ${index} has invalid role:`, msg.role)
        return true
      }
      if (typeof msg.content !== 'string') {
        console.error(`Message ${index} has invalid content:`, msg.content)
        return true
      }
      return false
    })

    if (invalidMessages.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Invalid message format',
        details: `Found ${invalidMessages.length} invalid messages. Each message must have 'role' (user|assistant) and 'content' (string).`
      })
    }

    // Use messages directly since they already have the correct format
    const modelMessages = messages.map(msg => ({
      role: msg.role,
      content: msg.content
    }))
    
    console.log('Model messages for AI:', JSON.stringify(modelMessages, null, 2))

    const result = await streamText({
      model: google('models/gemini-1.5-flash'),
      messages: modelMessages,
    })

    // Collect the full response text
    let fullResponse = ''
    for await (const textPart of result.textStream) {
      fullResponse += textPart
    }

    // ✅ Log the full response on the backend
    console.log('Full model response:', fullResponse)

    // Send the complete response as JSON
    res.status(200).json({
      success: true,
      message: fullResponse,
      messageId: Date.now().toString(), // Simple ID generation
    })
  } catch (error: any) {
    console.error('API Error:', error)
    res.status(500).json({
      message: 'Internal server error',
      error: error.message || error,
      details: error,
    })
  }
}
