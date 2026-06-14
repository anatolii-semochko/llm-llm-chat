import React from 'react'

const Message = ({ type, text, time }) => {
  if (type === 'incoming') {
    return (
      <div className="incoming_msg">
        <div className="incoming_msg_img">
          <img src="https://ptetutorials.com/images/user-profile.png" alt="ai" />
        </div>
        <div className="received_msg">
          <div className="received_withd_msg">
            <p>{text}</p>
            <span className="time_date">{time}</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="outgoing_msg">
      <div className="sent_msg">
        <p>{text}</p>
        <span className="time_date">{time}</span>
      </div>
    </div>
  )
}

export default Message