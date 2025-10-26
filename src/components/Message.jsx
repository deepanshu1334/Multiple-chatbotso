
import React from "react";

const Message = ({ role, text }) => {
  return (
    <div className={`message ${role}`}>
      <div className="message-content">{text}</div>
    </div>
  );
};

export default Message;
