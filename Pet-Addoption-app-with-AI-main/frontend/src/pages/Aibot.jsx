
import React, { useEffect, useRef, useState } from 'react';
import ChatbotIcon from "../Components/ChatbotIcon"
import { useNavigate } from 'react-router-dom';


function App() {

    const navigate = useNavigate()
  const chatBodyRef = useRef()

  const [chatHistory, setChatHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const inputRef = useRef();

  function updateHistory(text) {
    
    setChatHistory(prev => [...prev.filter(msg => msg.text !== "Thinking..."), { role: "model", text }]);
  }

  async function generateBotResponse(history) {
    setIsLoading(true);
    setError(null);
    
    try {
      const formattedHistory = history.map(({ role, text }) => ({ role, parts: [{ text }] }));
      
      const requestOptions = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: formattedHistory })
      };

      const response = await fetch(import.meta.env.VITE_API_URL, requestOptions);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error?.message || "Something went wrong!");
      }

      const apiResponseText = data.candidates[0].content.parts[0].text
        .replace(/\*\*(.*?)\*\*/g, "$1")
        .trim();

      updateHistory(apiResponseText);
    } catch (error) {
      console.error(error);
      setError(error.message);
      updateHistory("Sorry, I encountered an error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    const userMessage = inputRef.current.value.trim();
    
    if (!userMessage) return;
    
    inputRef.current.value = "";
    const newChatHistory = [...chatHistory, { role: "user", text: userMessage }];
    setChatHistory(newChatHistory);
    
    setTimeout(() => {
      setChatHistory(prev => [...prev, { role: "model", text: "Thinking..." }]);
      generateBotResponse(newChatHistory);
    }, 600);
  }


  useEffect(() => {

    chatBodyRef.current.scrollTo({top: chatBodyRef.current.scrollHeight, behavior:"smooth"})

  },[chatBodyRef])


  return (
    <div className="w-full min-h-screen bg-slate-300 flex justify-center items-center relative">

<button id='chatbot-toggler' className='fixed top-[45px] right-[35px] border-none px-2 py-2 text-white
w-[120px] flex items-center justify-center rounded-full cursor-pointer bg-[#6D4FC2] font-bold' onClick={() => navigate("/home") }>

  Back home

</button>

      <div className="chatbot-popup bg-white w-[500px] rounded-xl shadow-xl overflow-hidden relative">
        {/* Chatbot Header */}
        <div className="chat-header bg-[#6D4FC2] flex items-center justify-between py-4 px-6">
          <div className="header-info flex gap-2.5 items-center">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="50" 
              className="h-[45px] w-[45px] p-[6px] fill-[#6D4FC2] bg-white rounded-full" 
              height="50" 
              viewBox="0 0 1024 1024"
              aria-hidden="true"
            >
              <path d="M738.3 287.6H285.7c-59 0-106.8 47.8-106.8 106.8v303.1c0 59 47.8 106.8 106.8 106.8h81.5v111.1c0 .7.8 1.1 1.4.7l166.9-110.6 41.8-.8h117.4l43.6-.4c59 0 106.8-47.8 106.8-106.8V394.5c0-59-47.8-106.9-106.8-106.9zM351.7 448.2c0-29.5 23.9-53.5 53.5-53.5s53.5 23.9 53.5 53.5-23.9 53.5-53.5 53.5-53.5-23.9-53.5-53.5zm157.9 267.1c-67.8 0-123.8-47.5-132.3-109h264.6c-8.6 61.5-64.5 109-132.3 109zm110-213.7c-29.5 0-53.5-23.9-53.5-53.5s23.9-53.5 53.5-53.5 53.5 23.9 53.5 53.5-23.9 53.5-53.5 53.5zM867.2 644.5V453.1h26.5c19.4 0 35.1 15.7 35.1 35.1v121.1c0 19.4-15.7 35.1-35.1 35.1h-26.5zM95.2 609.4V488.2c0-19.4 15.7-35.1 35.1-35.1h26.5v191.3h-26.5c-19.4 0-35.1-15.7-35.1-35.1zM561.5 149.6c0 23.4-15.6 43.3-36.9 49.7v44.9h-30v-44.9c-21.4-6.5-36.9-26.3-36.9-49.7 0-28.6 23.3-51.9 51.9-51.9s51.9 23.3 51.9 51.9z" />
            </svg>
            <h2 className="logo-text text-white font-bold text-xl">Ai Chatbot</h2>
          </div>
          <button 
          onClick={() => navigate("/home")}
            className="material-symbols-rounded h-[40px] w-[40px] outline-none border-none text-white cursor-pointer text-2xl pt-[2px] rounded-full mr-[-10px] bg-[#9370f3] hover:bg-[#593bab] transition-all"
            aria-label="Minimize chatbot"
          >
            close
          </button>
        </div>

        {/* Chatbot Body */}
        <div ref={chatBodyRef}
          className="chat-body h-[560px] flex flex-col gap-[20px] overflow-y-auto px-[22px] py-[45px] pb-[100px]"
          style={{
            scrollbarWidth: "thin",
            scrollbarColor: "#DDD3F9 transparent"
          }}
        >
          {/* Welcome message */}
          <div className="message bot-message flex gap-[11px] items-start mt-10">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="50" 
              className="h-[45px] w-[45px] p-[6px] fill-white bg-[#6D4FC2] rounded-full mb-[2px]" 
              height="50" 
              viewBox="0 0 1024 1024"
              aria-hidden="true"
            >
              <path d="M738.3 287.6H285.7c-59 0-106.8 47.8-106.8 106.8v303.1c0 59 47.8 106.8 106.8 106.8h81.5v111.1c0 .7.8 1.1 1.4.7l166.9-110.6 41.8-.8h117.4l43.6-.4c59 0 106.8-47.8 106.8-106.8V394.5c0-59-47.8-106.9-106.8-106.9zM351.7 448.2c0-29.5 23.9-53.5 53.5-53.5s53.5 23.9 53.5 53.5-23.9 53.5-53.5 53.5-53.5-23.9-53.5-53.5zm157.9 267.1c-67.8 0-123.8-47.5-132.3-109h264.6c-8.6 61.5-64.5 109-132.3 109zm110-213.7c-29.5 0-53.5-23.9-53.5-53.5s23.9-53.5 53.5-53.5 53.5 23.9 53.5 53.5-23.9 53.5-53.5 53.5zM867.2 644.5V453.1h26.5c19.4 0 35.1 15.7 35.1 35.1v121.1c0 19.4-15.7 35.1-35.1 35.1h-26.5zM95.2 609.4V488.2c0-19.4 15.7-35.1 35.1-35.1h26.5v191.3h-26.5c-19.4 0-35.1-15.7-35.1-35.1zM561.5 149.6c0 23.4-15.6 43.3-36.9 49.7v44.9h-30v-44.9c-21.4-6.5-36.9-26.3-36.9-49.7 0-28.6 23.3-51.9 51.9-51.9s51.9 23.3 51.9 51.9z" />
            </svg>
            <p className="message-text bg-[#F6F2FF] rounded-lg px-[16px] py-[12px] max-w-[75%] whitespace-pre-line text-[0.95rem]">
              Hey there! <br /> How can I help you today?
            </p>
          </div>

          {/* Chat history */}
          {chatHistory.map((chat, index) => (
            <div 
              key={`${index}-${chat.text.substring(0, 10)}`}
              className={`message flex gap-[11px] items-start ${chat.role === "model" ? "justify-start" : "justify-end"}`}
            >
              {chat.role === "model" && (
                <ChatbotIcon className="h-[45px] w-[45px] p-[6px] fill-white bg-[#6D4FC2] rounded-full" />
              )}
              <p 
                className={`message-text rounded-lg px-[16px] py-[12px] max-w-[75%] whitespace-pre-line ${
                  chat.role === "model" 
                    ? "bg-[#F6F2FF] text-gray-800" 
                    : "bg-[#6D4FC2] text-white"
                }`}
              >
                {chat.text}
              </p>
            </div>
          ))}

          {isLoading && (
            <div className="message flex gap-[11px] items-start">
              <ChatbotIcon className="h-[45px] w-[45px] p-[6px] fill-white bg-[#6D4FC2] rounded-full" />
              <p className="message-text bg-[#F6F2FF] rounded-lg px-[16px] py-[12px] max-w-[75%]">
                Thinking...
              </p>
            </div>
          )}
        </div>

        {/* Chatbot Footer */}
        <div className="chat-footer absolute bottom-0 w-full bg-white pt-5 pr-6 pb-5 pl-6 border-t border-gray-200">
          <form onSubmit={handleFormSubmit} className="chat-form flex items-center bg-white rounded-[32px] border border-gray-300">
            <input 
              type="text" 
              placeholder="Message..." 
              className="message-input outline-none h-[47px] px-[17px] text-base w-full rounded-[32px]" 
              required 
              ref={inputRef}
              disabled={isLoading}
              aria-label="Type your message"
            />
            <button 
              type="submit"
              className="material-symbols-rounded h-[35px] w-[40px] border-none outline-none cursor-pointer text-[1.15rem] text-white mr-[7px] rounded-full bg-[#6D4FC2] hover:bg-[#593bab] disabled:opacity-50"
              disabled={isLoading}
              aria-label="Send message"
            >
              arrow_upward
            </button>
          </form>
          {error && (
            <p className="text-red-500 text-sm mt-2">{error}</p>
          )}
        </div>
      </div>

    </div>
  );
}

export default App;
