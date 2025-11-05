import { GoogleGenerativeAI } from '@google/generative-ai'
import { NextRequest, NextResponse } from 'next/server'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')

interface ProblemContext {
  subject: string
  type: string
  task: string
}

function analyzeAndStructurePrompt(message: string): { context: ProblemContext; structuredPrompt: string } {
  const lowerMessage = message.toLowerCase()

  let subject = 'Physics'
  if (lowerMessage.includes('chemistry') || lowerMessage.includes('chemical')) {
    subject = 'Chemistry'
  } else if (lowerMessage.includes('biology') || lowerMessage.includes('biological')) {
    subject = 'Biology'
  }

  let type = 'Conceptual'
  if (/\d+/.test(message) || lowerMessage.includes('calculate') || lowerMessage.includes('find') || lowerMessage.includes('solve')) {
    type = 'Numerical'
  } else if (lowerMessage.includes('explain') || lowerMessage.includes('what is') || lowerMessage.includes('why')) {
    type = 'Conceptual'
  } else if (lowerMessage.includes('derive') || lowerMessage.includes('proof')) {
    type = 'Derivation'
  }

  const context: ProblemContext = {
    subject,
    type,
    task: 'Stepwise reasoning with formulas and units'
  }

  const structuredPrompt = `
You are PhysiXpert, an expert AI tutor specializing in Physics (and Chemistry, Biology).

**Problem Context:**
- Subject: ${context.subject}
- Type: ${context.type}
- Task: ${context.task}

**Student Question:**
${message}

**Instructions:**
1. Provide a clear, step-by-step explanation
2. For numerical problems:
   - Show all formulas used
   - Include proper SI units at each step
   - Perform dimensional analysis where applicable
   - Show intermediate calculations
3. For conceptual questions:
   - Break down the concept into simple parts
   - Use analogies when helpful
   - Explain the underlying physics principles
4. Use LaTeX notation for all mathematical expressions (wrap in $ for inline, $$ for display)
5. Highlight key formulas and results
6. If applicable, suggest what graphs or diagrams would help visualize the concept

**Response Format:**
- Start with a brief overview
- Number each step clearly
- End with a summary or final answer
- Use proper formatting with markdown and LaTeX
`

  return { context, structuredPrompt }
}

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json()

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Invalid message format' },
        { status: 400 }
      )
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'API key not configured. Please set GEMINI_API_KEY in .env.local' },
        { status: 500 }
      )
    }

    const { structuredPrompt } = analyzeAndStructurePrompt(message)

    const model = genAI.getGenerativeModel({ model: 'gemini-pro' })

    let response
    let attempts = 0
    const maxAttempts = 3

    while (attempts < maxAttempts) {
      try {
        const result = await model.generateContent(structuredPrompt)
        response = result.response
        break
      } catch (error: any) {
        attempts++
        if (attempts >= maxAttempts) {
          throw error
        }
        await new Promise(resolve => setTimeout(resolve, 1000 * attempts))
      }
    }

    if (!response) {
      throw new Error('Failed to get response from Gemini')
    }

    const text = response.text()

    return NextResponse.json({
      response: text,
      timestamp: new Date().toISOString()
    })

  } catch (error: any) {
    console.error('Chat API Error:', error)

    return NextResponse.json(
      {
        error: 'Failed to process request',
        message: error.message || 'Unknown error occurred',
        response: "I apologize, but I'm experiencing technical difficulties. Please try again in a moment. If the problem persists, check your API configuration."
      },
      { status: 500 }
    )
  }
}
