import { useState, useRef, useEffect } from 'react';

import recipes from '../../data/recipes.json'  // импорт бд с рецептами
import './Assistant.css';

export default function Assistant() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Здравствуйте! Я кулинарный помощник. Чем могу помочь?\n\n- Подобрать рецепт по продуктам\n- Заменить ингредиент\n- Рассказать о блюде"
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const getBotResponse = async (userMessage) => {
    const response = await fetch('http://localhost:5000/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: userMessage
      })
    });

    const data = await response.json();
    return data.reply;
  };

  const sendMessage = async () => {
    if (inputValue.trim() === '') return;

    const userMessage = {
      id: messages.length + 1,
      sender: 'user',
      text: inputValue
    };

    setMessages(prev => [...prev, userMessage]);

    const currentInput = inputValue;

    setInputValue('');
    setIsTyping(true);

    try {
      const botResponse = await getBotResponse(currentInput);

      const botMessage = {
        id: messages.length + 2,
        sender: 'bot',
        text: botResponse
      };

      setMessages(prev => [...prev, botMessage]);
    }
    catch {
      setMessages(prev => [
        ...prev,
        {
          id: messages.length + 2,
          sender: 'bot',
          text: 'Ошибка подключения к серверу'
        }
      ]);
    }

    setIsTyping(false);
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      sendMessage();
    }
  };

  const quickQuestion = (question) => {
    setInputValue(question);
  };

  return (
    <div className="assistant-page">
      <div className="assistant-container">

        <div className="assistant-header">
          <h1 className="assistant-title">Кулинарный помощник</h1>
          <p className="assistant-subtitle">Задайте вопрос о любом блюде или продукте</p>
        </div>

        <div className="chat-window">
          <div className="messages-area">
            {messages.map((msg) => (
              <div key={msg.id} className={`message ${msg.sender === 'bot' ? 'bot-message' : 'user-message'}`}>
                <div className="message-avatar">
                  {msg.sender === 'bot' ? 'A' : 'U'}
                </div>
                <div className="message-bubble">
                  <p className="message-text">{msg.text}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="message bot-message">
                <div className="message-avatar">A</div>
                <div className="message-bubble typing">
                  <span>.</span><span>.</span><span>.</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="quick-questions">
            <p className="quick-title">Быстрые вопросы:</p>
            <div className="quick-buttons">
              <button onClick={() => quickQuestion("Чем заменить помидоры?")} className="quick-btn">Заменить помидоры</button>
              <button onClick={() => quickQuestion("Чем заменить сыр?")} className="quick-btn">Заменить сыр</button>
              <button onClick={() => quickQuestion("Быстрый ужин за 15 минут")} className="quick-btn">Быстрый ужин</button>
              <button onClick={() => quickQuestion("Вегетарианские блюда")} className="quick-btn">Вегетарианское</button>
              <button onClick={() => quickQuestion("Простой десерт")} className="quick-btn">Простой десерт</button>
              <button onClick={() => quickQuestion("Что приготовить из курицы и картошки?")} className="quick-btn">Курица и картошка</button>
              <button onClick={() => quickQuestion("Рецепт блинов")} className="quick-btn">Рецепт блинов</button>
              <button onClick={() => quickQuestion("Рецепт пасты")} className="quick-btn">Рецепт пасты</button>
            </div>
          </div>

          <div className="input-area">
            <input
              type="text"
              className="assistant-input"
              placeholder="Введите ваш вопрос..."
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              onKeyPress={handleKeyPress}
            />
            <button className="send-btn" onClick={sendMessage}>
              Отправить
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}