import RobotProfileImage from '../assets/robot.png'
import UserProfileImage from '../assets/user.png'
import './ChatMessage.css'


export function ChatMessage({ message, sender }) {
  const senderImage =
    sender === "user" ? (
      <img src={UserProfileImage} className="chat-message-profile" />
    ) : (
      <img src={RobotProfileImage} className="chat-message-profile" />
    );

  return (
    <div
      className={sender === "user" ? "chat-message-user" : "chat-message-robot"}
    >
      {sender === "robot" && senderImage}
      <div className="chat-message-text">{message}</div>
      {sender === "user" && senderImage}
    </div>
  );
}