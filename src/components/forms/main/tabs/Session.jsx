import React from 'react'
import { useChatContext } from '../../../../contexts/ChatContext'

const Session = () => {
  const { getRecentSessions, switchToSession, deleteSession, currentSessionId } = useChatContext()

  const sessions = getRecentSessions(20)

  const handleSessionSelect = (sessionId) => {
    switchToSession(sessionId)
  }

  const handleDeleteSession = (sessionId, e) => {
    e.stopPropagation()
    if (window.confirm('Are you sure you want to delete this session?')) {
      deleteSession(sessionId)
    }
  }

  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString()
    } catch (e) {
      return 'Unknown'
    }
  }

  return (
    <div className="inbox_chat scroll">
      {sessions.length === 0 && (
        <div className="text-center p-3 text-muted">
          No sessions available
        </div>
      )}

      {sessions.map((session) => (
        <div
          key={session.sessionId}
          className={`chat_list ${currentSessionId === session.sessionId ? 'active_chat' : ''}`}
          onClick={() => handleSessionSelect(session.sessionId)}
          style={{ cursor: 'pointer' }}
        >
          <div className="chat_people">
            <div className="chat_img">
              <i className="fa fa-comments" style={{ fontSize: '24px', color: '#0465ac' }}></i>
            </div>
            <div className="chat_ib">
              <h5>
                Session {session.sessionId.substring(0, 8)}...
                <span className="chat_date">{formatDate(session.datetime)}</span>
                <button
                  className="btn btn-sm btn-outline-danger ms-2"
                  onClick={(e) => handleDeleteSession(session.sessionId, e)}
                  title="Delete session"
                  style={{ float: 'right', fontSize: '10px', padding: '2px 6px' }}
                >
                  <i className="fa fa-trash"></i>
                </button>
              </h5>
              <p>{session.request || 'New session'}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Session