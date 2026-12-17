import { useEffect, useRef, useState } from 'react'
import { IoAlertCircleOutline, IoCheckmarkOutline, IoCopyOutline } from 'react-icons/io5'
import { CONTACT_EMAIL } from '@/constants/contact'

export interface CopyEmailButtonProps {
  email?: string
  className?: string
  feedbackResetMs?: number
}

type CopyState = 'idle' | 'copied' | 'failed'

function legacyCopyText(text: string): boolean {
  if (typeof document === 'undefined' || typeof document.execCommand !== 'function') {
    return false
  }

  const previousFocus =
    document.activeElement instanceof HTMLElement ? document.activeElement : null
  const field = document.createElement('textarea')
  field.value = text
  field.setAttribute('readonly', '')
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0;pointer-events:none'
  document.body.append(field)
  field.select()

  try {
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    field.remove()
    previousFocus?.focus({ preventScroll: true })
  }
}

const CopyEmailButton = ({
  email = CONTACT_EMAIL,
  className = '',
  feedbackResetMs = 2500
}: CopyEmailButtonProps) => {
  const [copyState, setCopyState] = useState<CopyState>('idle')
  const [statusMessage, setStatusMessage] = useState('')
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const lastAnnouncementRef = useRef('')

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  const announceResult = (nextState: 'copied' | 'failed') => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
    }

    const baseMessage =
      nextState === 'copied'
        ? `Copied ${email} to clipboard`
        : `Copy failed — email ${email} directly`

    // Append a no-break space on consecutive identical announcements so VoiceOver re-announces.
    const nextMessage =
      baseMessage === lastAnnouncementRef.current ? `${baseMessage}\u00A0` : baseMessage
    lastAnnouncementRef.current = nextMessage

    setCopyState(nextState)
    setStatusMessage(nextMessage)

    timerRef.current = setTimeout(() => {
      setCopyState('idle')
      setStatusMessage('')
      timerRef.current = null
    }, feedbackResetMs)
  }

  const handleCopy = async () => {
    let succeeded = false

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(email)
        succeeded = true
      } catch {
        succeeded = legacyCopyText(email)
      }
    } else {
      succeeded = legacyCopyText(email)
    }

    announceResult(succeeded ? 'copied' : 'failed')
  }

  const buttonLabel =
    copyState === 'copied' ? 'Copied Email' : copyState === 'failed' ? 'Copy Failed' : 'Copy Email'

  return (
    <span className='inline-flex flex-col items-start gap-1.5'>
      <button
        type='button'
        onClick={handleCopy}
        data-copied={copyState === 'copied' ? '' : undefined}
        data-failed={copyState === 'failed' ? '' : undefined}
        className={`btn-primary-custom min-h-[40px] min-w-[40px] ${className}`.trim()}
      >
        {copyState === 'copied' ? (
          <IoCheckmarkOutline size={16} aria-hidden='true' />
        ) : copyState === 'failed' ? (
          <IoAlertCircleOutline size={16} aria-hidden='true' />
        ) : (
          <IoCopyOutline size={16} aria-hidden='true' />
        )}
        <span>{buttonLabel}</span>
      </button>

      <span
        role='status'
        aria-live='polite'
        aria-atomic='true'
        className={`text-xs font-medium min-h-[1rem] transition-opacity duration-150 motion-reduce:transition-none ${
          statusMessage
            ? copyState === 'failed'
              ? 'opacity-100 text-error'
              : 'opacity-100 text-primary'
            : 'opacity-0 select-none'
        }`}
      >
        {statusMessage}
      </span>
    </span>
  )
}

export default CopyEmailButton
