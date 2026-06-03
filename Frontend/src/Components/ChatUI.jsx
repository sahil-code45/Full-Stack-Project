import { useState, useRef, useEffect } from "react";

import { BsRobot, BsSendFill, BsEmojiSmile, BsPaperclip } from "react-icons/bs";
import EmojiPicker from "emoji-picker-react";
import { motion } from "framer-motion";
import { chatapi } from "../Services/Chatapi";

import "bootstrap/dist/css/bootstrap.min.css";
import "../../css/ChatUi.css";
import Loader from "./loader";

export default function ChatUI() {
  const [message, setMessage] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);

  const chatEndRef = useRef(null);
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! I'm Ai Assistant, How can I help you today?",
      time: "9:49 pm",
    },
  ]);

  const handleEmojiClick = (emojiData) => {
    setMessage((prev) => prev + emojiData.emoji);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const sendMessagedata = async () => {
    if (!message.trim()) return;

    // USER MESSAGE

    const userMessage = {
      sender: "user",
      text: message,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMessage]);

    const currentMessage = message;

    setMessage("");

    const loadingMessage = {
      sender: "bot",
      text: "",
      loading: true,
      time: "",
    };
    setMessages((prev) => [...prev, loadingMessage]);

    try {
      setLoading(true);
      const response = await chatapi(currentMessage);

      // BOT MESSAGE

      const botMessage = {
        sender: "bot",
        text: response.reply,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [
        ...prev.filter((msg) => !msg.loading),
        botMessage,
      ]);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="main-container">
      <div className="chat-card">
        {/* CHAT BODY */}

        <div className="chat-body">
          {messages.map((msg, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.3,
              }}
              className={`message-row ${
                msg.sender === "user" ? "user-row" : "bot-row"
              }`}
            >
              {/* BOT IMAGE */}

              {msg.sender === "bot" && (
                <div className="bot-avatar">
                  <BsRobot />
                </div>
              )}

              <div >
                <small className="time-text">{msg.time}</small>

                {msg.loading ? (
                  <div className="bot-loader">
                    <Loader />
                  </div>
                ) : (
                  <div
                    className={`message-box ${
                      msg.sender === "user" ? "user-message" : "bot-message"
                    }`}
                  >
                    {msg.text}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
          <div ref={chatEndRef}></div>
        </div>

        {/* INPUT */}

        <div className="chat-input-area">
          <button className="icon-btn">
            <BsPaperclip />
          </button>

          <div className="input-box">
            <input
              type="text"
              placeholder="Write..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessagedata()}
            />

            <button
              className="emoji-btn"
              onClick={() => setShowEmoji(!showEmoji)}
            >
              <BsEmojiSmile />
            </button>

            {showEmoji && (
              <div className="emoji-picker">
                <EmojiPicker onEmojiClick={handleEmojiClick} />
              </div>
            )}
          </div>

          <button className="send-btn" onClick={sendMessagedata}>
            <BsSendFill />
          </button>
        </div>
      </div>
    </div>
  );
}
