import React, { useState } from 'react'
import { Sparkles, Send, Copy, Check, X } from 'lucide-react'

/**
 * AI Assistant panel for generating content
 * This is the key feature that shows off AI capabilities
 */
const AIAssistant = ({
  title = 'AI Assistant',
  placeholder = 'Describe what you need...',
  suggestions = [],
  onGenerate,
  accentColor = 'emerald'
}) => {
  const [prompt, setPrompt] = useState('')
  const [output, setOutput] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [copied, setCopied] = useState(false)

  const accentColors = {
    emerald: {
      gradient: 'from-emerald-500/20 to-teal-500/20',
      border: 'border-emerald-500/30',
      text: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
      hoverBg: 'hover:bg-emerald-500/20',
    },
    violet: {
      gradient: 'from-violet-500/20 to-purple-500/20',
      border: 'border-violet-500/30',
      text: 'text-violet-400',
      bg: 'bg-violet-500/10',
      hoverBg: 'hover:bg-violet-500/20',
    },
    amber: {
      gradient: 'from-amber-500/20 to-orange-500/20',
      border: 'border-amber-500/30',
      text: 'text-amber-400',
      bg: 'bg-amber-500/10',
      hoverBg: 'hover:bg-amber-500/20',
    }
  }

  const colors = accentColors[accentColor]

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    setIsGenerating(true)
    setOutput('')

    // Simulate AI generation with typing effect
    const result = onGenerate ? await onGenerate(prompt) : generateDemoResponse(prompt)

    // Simulate typing effect
    let i = 0
    const typingInterval = setInterval(() => {
      if (i < result.length) {
        setOutput(result.slice(0, i + 1))
        i++
      } else {
        clearInterval(typingInterval)
        setIsGenerating(false)
      }
    }, 15)
  }

  const generateDemoResponse = (input) => {
    // Demo responses based on common prompts
    const responses = {
      default: `Here's a draft based on your request:\n\n---\n\nSubject: Following up on our conversation\n\nHi [Client Name],\n\nI wanted to follow up on our recent discussion and provide you with an update on the progress we've made.\n\n[Key points would be inserted here based on project context]\n\nPlease let me know if you have any questions or if you'd like to schedule a call to discuss further.\n\nBest regards,\n[Your Name]`
    }
    return responses.default
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSuggestion = (suggestion) => {
    setPrompt(suggestion)
  }

  const handleClear = () => {
    setOutput('')
    setPrompt('')
  }

  return (
    <div className="bg-slate-900/30 border border-slate-800/50 rounded-xl overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-800/50 flex items-center gap-3">
        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${colors.gradient} border ${colors.border} flex items-center justify-center`}>
          <Sparkles className={`w-4 h-4 ${colors.text}`} />
        </div>
        <div>
          <h3 className="text-sm font-medium text-slate-200">{title}</h3>
          <p className="text-xs text-slate-500">AI-powered content generation</p>
        </div>
      </div>

      {/* Suggestions */}
      {suggestions.length > 0 && !output && (
        <div className="px-6 py-3 border-b border-slate-800/30 flex flex-wrap gap-2">
          {suggestions.map((suggestion, i) => (
            <button
              key={i}
              onClick={() => handleSuggestion(suggestion)}
              className={`px-3 py-1.5 text-xs ${colors.bg} ${colors.text} border ${colors.border} rounded-full ${colors.hoverBg} transition-colors`}
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="p-6">
        <div className="flex gap-3">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={placeholder}
            rows={3}
            className="flex-1 px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-slate-600 resize-none"
          />
          <button
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
            className={`px-4 py-3 ${colors.bg} ${colors.text} border ${colors.border} rounded-lg ${colors.hoverBg} transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {isGenerating ? (
              <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Output */}
      {output && (
        <div className="px-6 pb-6">
          <div className="bg-slate-800/30 border border-slate-700/50 rounded-lg">
            <div className="flex items-center justify-between px-4 py-2 border-b border-slate-700/50">
              <span className="text-xs text-slate-500">Generated Content</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="p-1.5 text-slate-500 hover:text-slate-300 transition-colors"
                  title="Copy to clipboard"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
                <button
                  onClick={handleClear}
                  className="p-1.5 text-slate-500 hover:text-slate-300 transition-colors"
                  title="Clear"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="p-4">
              <pre className="text-sm text-slate-300 whitespace-pre-wrap font-sans">
                {output}
                {isGenerating && <span className="animate-pulse">▌</span>}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AIAssistant
