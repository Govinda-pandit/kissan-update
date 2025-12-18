import React, { useState } from 'react';
import { Send, MessageCircle, X } from 'lucide-react';
import { botResponses } from '../data/mockData';

const AISidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "नमस्ते किसान! 👋 मैं आपका Kisaan Mitra हूँ। आप मुझसे खेती के बारे में कुछ भी पूछ सकते हैं।",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(true);

  const suggestedQueries = [
    "Soil testing kaise karein?",
    "Best fertilizer for Wheat?",
    "Irrigation frequency for Rice?",
    "Pest management without chemicals?",
  ];

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: text,
      sender: "user",
      timestamp: new Date(),
    };
    setMessages([...messages, userMessage]);
    setInputValue("");
    setShowSuggestions(false);

    // Simulate bot response
    setTimeout(() => {
      const botResponse = botResponses[text] || 
        "मुझे खेद है, मुझे इस सवाल का सीधा जवाब नहीं मिला। कृपया किसी अन्य प्रश्न का प्रयास करें या अपने स्थानीय कृषि विभाग से संपर्क करें।";
      
      const botMessage = {
        id: messages.length + 2,
        text: botResponse,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 500);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-kisan-green-600 to-kisan-green-700 text-white rounded-full shadow-xl hover:shadow-2xl transition flex items-center justify-center z-40 animate-pulse"
        title="Chat with Kisaan Mitra"
      >
        <MessageCircle size={24} />
      </button>
    );
  }

  return (
    <div className="fixed bottom-0 right-0 w-full sm:w-96 h-full sm:h-screen sm:rounded-l-lg bg-white shadow-2xl z-50 flex flex-col rounded-t-lg sm:rounded-t-none border-l-4 border-kisan-green-600">
      {/* Header */}
      <div className="bg-gradient-to-r from-kisan-green-600 to-kisan-green-700 text-white p-4 flex items-center justify-between rounded-t-lg sm:rounded-t-none">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-kisan-orange-400 rounded-full flex items-center justify-center text-lg font-bold">
            🤖
          </div>
          <div>
            <h3 className="font-bold">Kisaan Mitra</h3>
            <p className="text-xs text-green-100">AI Farming Assistant</p>
          </div>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="hover:bg-green-700 p-1 rounded transition"
        >
          <X size={24} />
        </button>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-xs px-4 py-3 rounded-lg ${
                msg.sender === "user"
                  ? "bg-kisan-green-600 text-white rounded-br-none"
                  : "bg-white text-gray-800 border-2 border-kisan-green-200 rounded-bl-none"
              }`}
            >
              <p className="text-sm">{msg.text}</p>
              <p className={`text-xs mt-1 ${msg.sender === "user" ? "text-green-100" : "text-gray-400"}`}>
                {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Suggested Queries */}
      {showSuggestions && messages.length <= 1 && (
        <div className="px-4 py-3 bg-kisan-green-50 border-t border-kisan-green-200">
          <p className="text-xs font-semibold text-gray-600 mb-2">Suggested Questions:</p>
          <div className="space-y-2">
            {suggestedQueries.map((query, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(query)}
                className="w-full text-left text-xs p-2 bg-white hover:bg-kisan-green-100 border border-kisan-green-300 rounded transition text-gray-700"
              >
                {query}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="border-t border-gray-200 p-4 bg-white">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage(inputValue)}
            placeholder="अपना प्रश्न पूछें..."
            className="flex-1 border-2 border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-kisan-green-500 text-sm"
          />
          <button
            onClick={() => handleSendMessage(inputValue)}
            className="bg-kisan-orange-500 hover:bg-kisan-orange-600 text-white p-2 rounded-lg transition"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AISidebar;
