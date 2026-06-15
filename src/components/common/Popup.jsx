import React, { useState, useEffect } from 'react'

const Popup = ({
  isOpen = false,
  onClose,
  title = '',
  body = '',
  width = 'middle', // 'small', 'middle', 'large', 'full'
  buttonClose = { title: 'Cancel', callback: undefined },
  buttons = [],
  children
}) => {
  const [error, setError] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  // Clear error when popup opens
  useEffect(() => {
    if (isOpen) {
      setError(null)
      setIsLoading(false)
    }
  }, [isOpen])

  // Escape key handler
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  // Prevent body scroll when popup is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const getWidthClass = () => {
    switch (width) {
      case 'small':
        return 'modal-sm'
      case 'large':
        return 'modal-lg'
      case 'full':
        return 'modal-xl'
      case 'middle':
      default:
        return ''
    }
  }

  const handleClose = () => {
    if (buttonClose?.callback) {
      handleButtonClick(buttonClose.callback)
    } else {
      onClose?.()
    }
  }

  const handleButtonClick = async (callback) => {
    if (!callback || typeof callback !== 'function') return

    try {
      setIsLoading(true)
      setError(null)

      const result = await callback()

      // Don't auto-close popup - let callback decide
      // onClose should be called by callback when needed

    } catch (err) {
      setError(err.message || 'An error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose()
    }
  }

  if (!isOpen) return null

  return (
    <div
      className="modal show d-block"
      tabIndex="-1"
      style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
      onClick={handleBackdropClick}
    >
      <div className={`modal-dialog modal-dialog-centered ${getWidthClass()}`}>
        <div className="modal-content">
          {/* Header */}
          {title && (
            <div className="modal-header">
              <h5 className="modal-title">{title}</h5>
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={handleClose}
                disabled={isLoading}
              >
              </button>
            </div>
          )}

          {/* Body */}
          <div className="modal-body">
            {error && (
              <div className="alert alert-danger" role="alert">
                <i className="fa fa-exclamation-triangle me-2"></i>
                {error}
              </div>
            )}

            {body && <div>{body}</div>}
            {children}
          </div>

          {/* Footer */}
          {(buttons.length > 0 || buttonClose) && (
            <div className="modal-footer">
              {isLoading && (
                <div className="spinner-border spinner-border-sm me-2" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              )}

              {/* Custom buttons */}
              {buttons.map((button, index) => (
                <button
                  key={index}
                  type="button"
                  className={`btn ${button.className || 'btn-primary'}`}
                  onClick={() => handleButtonClick(button.callback)}
                  disabled={isLoading}
                >
                  {button.title}
                </button>
              ))}

              {/* Close button */}
              {buttonClose && (
                <button
                  type="button"
                  className={`btn ${buttonClose.className || 'btn-secondary'}`}
                  onClick={handleClose}
                  disabled={isLoading}
                >
                  {buttonClose.title || 'Cancel'}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Popup