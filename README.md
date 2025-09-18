# AI Chatbot Frontend

A comprehensive AI-powered chatbot built with Next.js and the AI SDK, featuring all the AI elements from the official documentation. The chatbot is positioned as a floating widget in the bottom-right corner and includes advanced features like streaming responses, artifacts, code blocks, and more.

## Features

This chatbot includes **ALL** AI SDK elements as requested:

### Core Components
- ✅ **Message & Conversation** - Chat interface with user and assistant messages
- ✅ **Response** - Formatted AI responses with proper styling
- ✅ **Prompt Input** - Enhanced input with send, attachment, and voice buttons
- ✅ **Loader** - Loading states during AI processing
- ✅ **Actions** - Like, dislike, retry, copy, and share functionality

### Advanced Elements
- ✅ **Artifacts** - Interactive code previews with tabs (code/preview)
- ✅ **Code Block** - Syntax-highlighted code with copy functionality
- ✅ **Suggestions** - Quick action buttons for common queries
- ✅ **Sources** - Reference links and citations
- ✅ **Task** - Task management with status tracking
- ✅ **Tool** - Interactive tools with parameters
- ✅ **Web Preview** - Website link previews
- ✅ **Branch** - Multiple response options

### UI Features
- 🎨 Modern, clean design matching AI SDK documentation
- 📱 Responsive and mobile-friendly
- 🌙 Dark/light mode support
- ⚡ Streaming responses with real-time updates
- 🎯 Fixed bottom-right positioning
- 📏 Collapsible/expandable interface

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Google AI API key (for Gemini)

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Set up environment variables:**
Create a `.env.local` file in the root directory:
```bash
GOOGLE_GENERATIVE_AI_API_KEY=your_google_ai_api_key_here
```

Get your API key from [Google AI Studio](https://aistudio.google.com/app/apikey)

3. **Run the development server:**
```bash
npm run dev
```

4. **Open your browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Basic Chat
- Click the chat button in the bottom-right corner
- Type your message and press Enter or click Send
- The AI will respond with streaming text

### AI Elements Demo
When you first open the chatbot, you'll see a showcase of all AI elements including:
- Suggested prompts to get started
- Example sources and references
- Sample task with status tracking
- Interactive tool with parameters
- Web preview component

### Special Features

#### Artifacts
Ask the AI to create HTML or React components:
```
"Create a simple HTML button"
"Build a React counter component"
```
These will render as interactive artifacts with code/preview tabs.

#### Code Blocks
Any code in triple backticks will be syntax-highlighted:
```
"Show me a JavaScript function"
```

#### Sources
Responses can include source citations and references automatically.

## Project Structure

```
src/
├── components/
│   ├── ui/                 # Base UI components (buttons, inputs, etc.)
│   ├── ai-elements/        # All AI SDK elements
│   │   ├── message.tsx     # Message components
│   │   ├── response.tsx    # Response formatting
│   │   ├── conversation.tsx # Chat container
│   │   ├── prompt-input.tsx # Enhanced input
│   │   ├── actions.tsx     # Message actions
│   │   ├── loader.tsx      # Loading states
│   │   ├── artifact.tsx    # Code artifacts
│   │   ├── code-block.tsx  # Syntax highlighting
│   │   ├── suggestion.tsx  # Quick actions
│   │   ├── sources.tsx     # Citations
│   │   ├── task.tsx        # Task tracking
│   │   ├── tool.tsx        # Interactive tools
│   │   ├── web-preview.tsx # Link previews
│   │   └── branch.tsx      # Multiple options
│   └── chatbot.tsx         # Main chatbot component
├── pages/
│   ├── api/
│   │   └── chat.ts         # AI API endpoint
│   └── index.tsx           # Main page
├── styles/
│   └── globals.css         # Global styles + AI elements styling
└── lib/
    └── utils.ts            # Utility functions
```

## Dependencies

### Core AI Dependencies
- `@ai-sdk/react` - React hooks for AI interactions
- `@ai-sdk/google` - Google AI (Gemini) integration
- `ai` - Core AI SDK

### UI Dependencies
- `@radix-ui/*` - Accessible UI primitives
- `lucide-react` - Icons
- `tailwindcss` - Styling
- `class-variance-authority` - Component variants
- `clsx` & `tailwind-merge` - Class utilities

## Customization

### Styling
The chatbot uses Tailwind CSS with a custom design system. You can modify:
- Colors in `globals.css` CSS variables
- Component styles in individual AI element files
- Layout and positioning in `chatbot.tsx`

### AI Model
Change the AI model in `pages/api/chat.ts`:
```typescript
model: google('gemini-2.0-flash-exp') // or other supported Gemini models
```

### Features
Enable/disable specific AI elements by modifying the imports and usage in `chatbot.tsx`.

## API Reference

### Chat Endpoint
`POST /api/chat`

**Request:**
```json
{
  "messages": [
    {"role": "user", "content": "Hello!"},
    {"role": "assistant", "content": "Hi there!"}
  ]
}
```

**Response:** Streaming text response

## Troubleshooting

### Common Issues

1. **API Key Error**
   - Ensure your Google AI API key is set in `.env.local`
   - Verify the key is valid and has sufficient quota

2. **Styling Issues**
   - Make sure Tailwind CSS is properly configured
   - Check that all Radix UI dependencies are installed

3. **Component Errors**
   - Verify all AI elements are properly imported
   - Check for TypeScript errors in the console

### Support

For issues related to:
- **AI SDK**: Visit [ai-sdk.dev](https://ai-sdk.dev)
- **Next.js**: Check [Next.js docs](https://nextjs.org/docs)
- **This implementation**: Check the component files for examples

## License

MIT License - feel free to use this chatbot in your own projects!