import React, { useState, useRef, useEffect } from 'react';
import { Send, Image as ImageIcon, Loader2, User, Bot, X } from 'lucide-react';
import { ChatMessage, Role } from '../types';
import { sendChatMessage } from '../services/geminiService';

const AIChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: Role.MODEL,
      text: "您好！我是 Dr. Ai (爱医生)，您的个人健康助手。我可以帮您制定健身计划、提供营养建议，或者通过照片分析食物热量。今天有什么可以帮您？",
      timestamp: Date.now()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        // Remove data URL prefix for API logic, keep for display
        const base64Data = base64String.split(',')[1];
        setSelectedImage(base64String); // Keep full string for preview
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setSelectedImage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSendMessage = async () => {
    if ((!inputText.trim() && !selectedImage) || isLoading) return;

    const currentText = inputText;
    const currentImage = selectedImage;
    
    // Clear inputs immediately
    setInputText('');
    setSelectedImage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';

    // Add user message
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: Role.USER,
      text: currentText,
      image: currentImage || undefined,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      // Prepare image data for API if exists (strip header)
      const imageForApi = currentImage ? currentImage.split(',')[1] : undefined;
      
      const responseText = await sendChatMessage(currentText, imageForApi);

      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: Role.MODEL,
        text: responseText,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error(error);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: Role.MODEL,
        text: "抱歉，处理您的请求时出现错误。",
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 h-[calc(100vh-140px)] flex flex-col overflow-hidden">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-slate-50">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex w-full ${msg.role === Role.USER ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex max-w-[85%] md:max-w-[70%] ${msg.role === Role.USER ? 'flex-row-reverse' : 'flex-row'} items-start gap-3`}>
              {/* Avatar */}
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                msg.role === Role.USER ? 'bg-emerald-500 text-white' : 'bg-indigo-500 text-white'
              }`}>
                {msg.role === Role.USER ? <User size={16} /> : <Bot size={16} />}
              </div>

              {/* Bubble */}
              <div className={`flex flex-col space-y-2 p-4 rounded-2xl shadow-sm ${
                msg.role === Role.USER 
                  ? 'bg-white text-slate-800 rounded-tr-none border border-slate-100' 
                  : 'bg-indigo-600 text-white rounded-tl-none'
              }`}>
                {msg.image && (
                  <img 
                    src={msg.image} 
                    alt="User upload" 
                    className="w-full max-w-xs rounded-lg mb-2 border border-slate-200"
                  />
                )}
                <div className="whitespace-pre-wrap leading-relaxed text-sm">
                  {msg.text}
                </div>
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start w-full">
             <div className="flex flex-row items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center">
                <Bot size={16} />
              </div>
              <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-slate-100 shadow-sm flex items-center gap-2">
                <Loader2 size={16} className="animate-spin text-indigo-500" />
                <span className="text-slate-500 text-sm">Dr. Ai 正在思考中...</span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white p-4 border-t border-slate-200">
        {selectedImage && (
          <div className="mb-3 flex items-center gap-2 bg-slate-100 w-fit p-2 rounded-lg">
             <img src={selectedImage} alt="Preview" className="h-12 w-12 object-cover rounded-md" />
             <span className="text-xs text-slate-500 font-medium truncate max-w-[150px]">已选择图片</span>
             <button onClick={clearImage} className="p-1 hover:bg-slate-200 rounded-full transition-colors">
               <X size={14} className="text-slate-500" />
             </button>
          </div>
        )}
        <div className="flex items-end gap-2">
           <button 
             onClick={() => fileInputRef.current?.click()}
             className="p-3 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
             title="上传图片进行分析"
           >
             <ImageIcon size={24} />
           </button>
           <input 
             type="file" 
             ref={fileInputRef}
             onChange={handleFileChange}
             accept="image/*"
             className="hidden" 
           />
           
           <textarea
             value={inputText}
             onChange={(e) => setInputText(e.target.value)}
             onKeyDown={handleKeyPress}
             placeholder="咨询健康问题，制定健身计划，或上传食物照片..."
             className="flex-1 bg-slate-50 border border-slate-200 rounded-xl p-3 max-h-32 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 resize-none text-slate-700"
             rows={1}
             style={{ minHeight: '48px' }}
           />
           
           <button 
             onClick={handleSendMessage}
             disabled={isLoading || (!inputText.trim() && !selectedImage)}
             className={`p-3 rounded-xl transition-all flex-shrink-0 ${
               isLoading || (!inputText.trim() && !selectedImage)
                 ? 'bg-slate-100 text-slate-300' 
                 : 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-md hover:shadow-lg'
             }`}
           >
             {isLoading ? <Loader2 size={24} className="animate-spin" /> : <Send size={24} />}
           </button>
        </div>
        <p className="text-xs text-slate-400 mt-2 text-center">
          AI可能会犯错。如果遇到严重的健康问题，请务必咨询专业医生。
        </p>
      </div>
    </div>
  );
};

export default AIChat;