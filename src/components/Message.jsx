import React from 'react'

const Message = ({ type, text, datetime, model }) => {
  const formatTime = (datetimeStr) => {
    if (!datetimeStr) return 'Now'
    try {
      return new Date(datetimeStr).toLocaleTimeString()
    } catch (e) {
      return 'Now'
    }
  }

  if (type === 'response') {
    return (
      <div className="incoming_msg">
        <div className="incoming_msg_img">
          <img src="https://ptetutorials.com/images/user-profile.png" alt="ai" />
        </div>
        <div className="received_msg">
          <div className="received_withd_msg">
            <p>{text}</p>
            <span className="time_date">
              {formatTime(datetime)} {model && `| ${model}`}
            </span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="outgoing_msg">
      <div className="sent_msg">
        <p>{text}</p>
        <span className="time_date">{formatTime(datetime)}</span>
      </div>
    </div>
  )
}

export default Message