import { useState, type KeyboardEvent } from 'react'
import { Plus } from '@phosphor-icons/react'
import type { ChangelogEntry } from '../data/studioData'
import { ButterflyMark } from './ButterflyMark'

interface RightUtilityPanelProps {
  entries: ChangelogEntry[]
  externalPrompt?: string | null
  onConsumeExternalPrompt?: () => void
}

interface ChatMessage {
  id: number
  role: 'user' | 'bot'
  text: string
}

const SUGGESTION_TEXT =
  'Ask questions about SANROK, schedule a call, check availability and more.'

export function RightUtilityPanel({
  entries,
  externalPrompt,
  onConsumeExternalPrompt,
}: RightUtilityPanelProps) {
  const [inputValue, setInputValue] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([])

  const effectiveInput =
    externalPrompt !== undefined && externalPrompt !== null
      ? externalPrompt
      : inputValue

  const submitPrompt = (rawText: string) => {
    const trimmed = rawText.trim()
    if (!trimmed) return

    const nowId = Date.now()
    const userMsg: ChatMessage = { id: nowId, role: 'user', text: trimmed }
    const botMsg: ChatMessage = {
      id: nowId + 1,
      role: 'bot',
      text: 'SANROK studio is currently online. Reach us via Work inquiries or open Porch to view daily availability.',
    }

    setMessages((prev) => [...prev, userMsg, botMsg])
    setInputValue('')
    if (onConsumeExternalPrompt) {
      onConsumeExternalPrompt()
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey || !e.shiftKey)) {
      e.preventDefault()
      submitPrompt(effectiveInput)
    }
  }

  const handleResetOrAttach = () => {
    setMessages([])
    setInputValue('')
    if (onConsumeExternalPrompt) {
      onConsumeExternalPrompt()
    }
  }

  return (
    <aside className="right-rail" aria-label="Changelog and studio assistant">
      <section className="changelog-section" aria-label="Changelog">
        <h2 className="changelog-section__title">Changelog</h2>
        <ol className="changelog-list">
          {entries.map((entry) => (
            <li key={entry.version} className="changelog-item">
              <span
                className={`changelog-item__dot${
                  entry.active ? ' changelog-item__dot--active' : ''
                }`}
                aria-hidden="true"
              />
              <div className="changelog-item__head">
                <span
                  className={`changelog-item__version${
                    entry.active ? ' changelog-item__version--active' : ''
                  }`}
                >
                  {entry.version}
                </span>
                <span className="changelog-item__date">{entry.date}</span>
              </div>
              <p className="changelog-item__desc">{entry.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="assistant-section" aria-label="Studio assistant">
        <div className="assistant-stage">
          {messages.length === 0 ? (
            <ButterflyMark
              width={64}
              height={68}
              className="assistant-watermark"
            />
          ) : (
            <div className="assistant-thread">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`assistant-msg assistant-msg--${msg.role}`}
                >
                  {msg.text}
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          className="suggestion-card"
          onClick={() => submitPrompt(SUGGESTION_TEXT)}
        >
          {SUGGESTION_TEXT}
        </button>

        <div className="composer-row">
          <button
            type="button"
            className="composer-plus-btn"
            aria-label="New studio assistant conversation"
            onClick={handleResetOrAttach}
          >
            <Plus size={14} weight="regular" aria-hidden="true" />
          </button>

          <div className="composer-input-wrap">
            <input
              type="text"
              className="composer-input"
              placeholder="Ask"
              aria-label="Ask SANROK studio assistant"
              value={effectiveInput}
              onChange={(e) => {
                if (onConsumeExternalPrompt && externalPrompt !== null) {
                  onConsumeExternalPrompt()
                }
                setInputValue(e.target.value)
              }}
              onKeyDown={handleKeyDown}
            />
            <kbd className="composer-shortcut">Cmd+Enter</kbd>
          </div>
        </div>

        <div className="assistant-footer">
          <button
            type="button"
            className="assistant-footer__link"
            onClick={() =>
              submitPrompt('How does SANROK Studio use Ink & Paper?')
            }
          >
            Help
          </button>
          <button
            type="button"
            className="assistant-footer__link"
            onClick={() => submitPrompt('Tell me about studio privacy.')}
          >
            Privacy Policy
          </button>
        </div>
      </section>
    </aside>
  )
}
