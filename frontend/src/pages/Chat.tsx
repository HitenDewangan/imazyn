import React, { useState, useRef, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Send, Paperclip, MoreVertical, Phone, Video } from 'lucide-react';
import { useAuthContext } from '../context/AuthContext';

interface Message {
  id: string;
  sender: 'me' | 'other';
  content: string;
  timestamp: Date;
  type: 'text' | 'file';
}

const Chat: React.FC = () => {
  const { conversationId } = useParams();
  const { user } = useAuthContext();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'other', content: 'Hi! I\'m interested in your horror film project. Can we discuss the DP role?', timestamp: new Date(Date.now() - 3600000), type: 'text' },
    { id: '2', sender: 'me', content: 'Absolutely! I\'d love to hear about your experience with horror cinematography.', timestamp: new Date(Date.now() - 3000000), type: 'text' },
    { id: '3', sender: 'other', content: 'I\'ve worked on several indie horror films. Here\'s my reel from last year.', timestamp: new Date(Date.now() - 1800000), type: 'text' },
  ]);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [conversations] = useState([
    { id: '1', name: 'Sarah Johnson', lastMessage: 'Sounds great! When do we start?', timestamp: '2 min ago', unread: 2, avatar: 'SJ' },
    { id: '2', name: 'Mike Chen', lastMessage: 'I can send you the edited footage tomorrow', timestamp: '1 hour ago', unread: 0, avatar: 'MC' },
    { id: '3', name: 'Emma Davis', lastMessage: 'Thanks for the quick response!', timestamp: '3 hours ago', unread: 1, avatar: 'ED' },
  ]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    if (message.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        sender: 'me',
        content: message,
        timestamp: new Date(),
        type: 'text'
      };
      setMessages([...messages, newMessage]);
      setMessage('');
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-lg shadow-soft overflow-hidden h-[600px] flex">
        {/* Conversations Sidebar */}
        <div className="w-1/3 border-r border-secondary-200">
          <div className="p-4 border-b border-secondary-200">
            <h2 className="text-lg font-semibold text-secondary-900">Messages</h2>
          </div>
          <div className="overflow-y-auto h-full">
            {conversations.map(conv => (
              <div key={conv.id} className={`p-4 border-b border-secondary-100 hover:bg-secondary-50 cursor-pointer ${conversationId === conv.id ? 'bg-primary-50' : ''}`}>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white font-medium text-sm">
                    {conv.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-secondary-900 truncate">{conv.name}</h3>
                      <span className="text-xs text-secondary-500">{conv.timestamp}</span>
                    </div>
                    <p className="text-sm text-secondary-600 truncate">{conv.lastMessage}</p>
                  </div>
                  {conv.unread > 0 && (
                    <div className="w-5 h-5 bg-primary-600 rounded-full flex items-center justify-center">
                      <span className="text-xs text-white">{conv.unread}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="p-4 border-b border-secondary-200 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white font-medium">
                SJ
              </div>
              <div>
                <h3 className="font-medium text-secondary-900">Sarah Johnson</h3>
                <p className="text-sm text-secondary-500">Online now</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button className="p-2 text-secondary-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg">
                <Phone className="h-5 w-5" />
              </button>
              <button className="p-2 text-secondary-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg">
                <Video className="h-5 w-5" />
              </button>
              <button className="p-2 text-secondary-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg">
                <MoreVertical className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${msg.sender === 'me' ? 'bg-primary-600 text-white' : 'bg-secondary-100 text-secondary-900'}`}>
                  <p className="text-sm">{msg.content}</p>
                  <p className={`text-xs mt-1 ${msg.sender === 'me' ? 'text-primary-100' : 'text-secondary-500'}`}>
                    {formatTime(msg.timestamp)}
                  </p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-secondary-200">
            <div className="flex items-center space-x-2">
              <button className="p-2 text-secondary-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg">
                <Paperclip className="h-5 w-5" />
              </button>
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Type your message..."
                className="flex-1 px-3 py-2 border border-secondary-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <button onClick={sendMessage} className="btn-primary p-2">
                <Send className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
