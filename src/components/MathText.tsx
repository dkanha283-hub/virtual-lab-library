import React from 'react'
import katex from 'katex'
import 'katex/dist/katex.min.css'

interface MathTextProps {
  text: string
  className?: string
  block?: boolean
}

function renderLatex(expr: string, displayMode: boolean): string {
  try {
    return katex.renderToString(expr.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
    })
  } catch {
    return expr
  }
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '', block = false }) => {
  if (!text) return null

  if (block && !text.includes('$') && !text.includes('\\(') && !text.includes('\\[')) {
    return (
      <div
        className={`overflow-x-auto py-1 ${className}`}
        dangerouslySetInnerHTML={{ __html: renderLatex(text, true) }}
      />
    )
  }

  const tokenRegex = /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\$(?:\\.|[^$\n])+?\$|\\\([\s\S]+?\\\))/g
  const parts = text.split(tokenRegex)

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (!part) return null
        if ((part.startsWith('$$') && part.endsWith('$$')) || (part.startsWith('\\[') && part.endsWith('\\]'))) {
          return (
            <span
              key={idx}
              className="block my-2 overflow-x-auto"
              dangerouslySetInnerHTML={{ __html: renderLatex(part.slice(2, -2), true) }}
            />
          )
        }
        if (part.startsWith('$') && part.endsWith('$')) {
          return (
            <span
              key={idx}
              dangerouslySetInnerHTML={{ __html: renderLatex(part.slice(1, -1), false) }}
            />
          )
        }
        if (part.startsWith('\\(') && part.endsWith('\\)')) {
          return (
            <span
              key={idx}
              dangerouslySetInnerHTML={{ __html: renderLatex(part.slice(2, -2), false) }}
            />
          )
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>
      })}
    </span>
  )
}
