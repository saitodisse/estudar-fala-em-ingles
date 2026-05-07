'use client';

import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Mic, MicOff, Send, X, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Initialize Gemini
let aiClient: GoogleGenAI | null = null;
const getAiClient = () => {
  if (!aiClient) {
    const key = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
    if (key) {
      aiClient = new GoogleGenAI({ apiKey: key });
    }
  }
  return aiClient;
};

type SessionType = 'warmup' | 'guided' | 'review' | null;

interface Message {
  role: 'user' | 'model';
  text: string;
}

export default function FluencyApp() {
  const [activeSession, setActiveSession] = useState<SessionType>(null);
  
  return (
    <div className="flex h-screen w-full">
      {/* Sidebar - Based strictly on provided design */}
      <aside className="w-72 bg-[#F5F2EA] border-r border-[#E6E2D3] p-8 flex flex-col justify-between shrink-0">
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#606C38] rounded-xl flex items-center justify-center text-white text-xl">F</div>
            <h1 className="text-2xl font-serif font-bold tracking-tight text-[#283618]">FluencyLoop</h1>
          </div>
          <nav className="space-y-2 text-[#4A5D23]">
            <a href="#" className="flex items-center gap-3 p-3 bg-white/50 rounded-xl font-medium shadow-sm">
              <span className="text-lg">●</span> Dashboard
            </a>
            <a href="#" className="flex items-center gap-3 p-3 hover:bg-white/30 rounded-xl transition-colors">
              <span className="text-lg opacity-50">○</span> Weekly Plan
            </a>
            <a href="#" className="flex items-center gap-3 p-3 hover:bg-white/30 rounded-xl transition-colors">
              <span className="text-lg opacity-50">○</span> AI Tutors
            </a>
            <a href="#" className="flex items-center gap-3 p-3 hover:bg-white/30 rounded-xl transition-colors">
              <span className="text-lg opacity-50">○</span> Vocabulary Bank
            </a>
          </nav>
        </div>
        <div className="bg-[#E6E2D3] rounded-2xl p-5 space-y-3">
          <div className="text-xs uppercase tracking-widest font-bold opacity-60">Weekly Progress</div>
          <div className="flex gap-1 h-2">
            <div className="flex-1 bg-[#606C38] rounded-full"></div>
            <div className="flex-1 bg-[#606C38] rounded-full"></div>
            <div className="flex-1 bg-[#606C38] rounded-full"></div>
            <div className="flex-1 bg-[#E6E2D3] border border-[#BC6C25] rounded-full"></div>
            <div className="flex-1 bg-white/40 rounded-full"></div>
          </div>
          <div className="text-sm italic">"You've hit 14 days streak!"</div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-[#FAF9F6] p-10 flex flex-col gap-8 relative">
        <header className="flex justify-between items-end">
          <div className="space-y-1">
            <p className="text-sm uppercase tracking-[0.2em] font-semibold text-[#BC6C25]">Monday: Professional Focus</p>
            <h2 className="text-5xl font-serif text-[#283618]">Hello, Marco</h2>
          </div>
          <div className="flex gap-4">
            <div className="text-right">
              <div className="text-2xl font-bold">55m</div>
              <div className="text-xs uppercase opacity-60 font-semibold">Goal Today</div>
            </div>
            <div className="w-px bg-[#E6E2D3] h-10"></div>
            <div className="text-right">
              <div className="text-2xl font-bold text-[#BC6C25]">12m</div>
              <div className="text-xs uppercase opacity-60 font-semibold">Done</div>
            </div>
          </div>
        </header>

        <section className="grid grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-[#E6E2D3] flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="px-3 py-1 bg-[#DDA15E]/20 text-[#BC6C25] text-xs font-bold rounded-full">ACTIVE</span>
                <span className="text-xs font-mono text-[#4A5D23]">10-15m</span>
              </div>
              <h3 className="text-xl font-serif font-bold mb-2">Oral Warm-up</h3>
              <p className="text-sm text-[#4A5D23] leading-relaxed">Goal: Unblock your mouth. Talk about your day freely with the AI.</p>
            </div>
            <button 
              onClick={() => setActiveSession('warmup')}
              className="mt-6 w-full py-3 bg-[#606C38] text-white rounded-2xl font-bold hover:bg-[#283618] transition-colors cursor-pointer">
              Start Warming Up
            </button>
          </div>
          {/* Card 2 */}
          <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-[#E6E2D3] flex flex-col justify-between opacity-80">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="px-3 py-1 bg-[#E6E2D3] text-[#4A5D23] text-xs font-bold rounded-full">PENDING</span>
                <span className="text-xs font-mono text-[#4A5D23]">20-30m</span>
              </div>
              <h3 className="text-xl font-serif font-bold mb-2">Guided Talk</h3>
              <p className="text-sm text-[#4A5D23] leading-relaxed">Topic: Work Meeting Simulation. Discuss architecture and deadlines.</p>
            </div>
            <button 
              onClick={() => setActiveSession('guided')}
              className="mt-6 w-full py-3 border border-[#E6E2D3] hover:bg-[#F5F2EA] text-[#4A5D23] transition-colors cursor-pointer rounded-2xl font-bold">
              Start Session
            </button>
          </div>
          {/* Card 3 */}
          <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-[#E6E2D3] flex flex-col justify-between opacity-80">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="px-3 py-1 bg-[#E6E2D3] text-[#4A5D23] text-xs font-bold rounded-full">PENDING</span>
                <span className="text-xs font-mono text-[#4A5D23]">10-20m</span>
              </div>
              <h3 className="text-xl font-serif font-bold mb-2">Daily Review</h3>
              <p className="text-sm text-[#4A5D23] leading-relaxed">Correction: Analyze 5 major mistakes from your conversations.</p>
            </div>
            <button 
              onClick={() => setActiveSession('review')}
              className="mt-6 w-full py-3 border border-[#E6E2D3] hover:bg-[#F5F2EA] text-[#4A5D23] transition-colors cursor-pointer rounded-2xl font-bold">
              Start Review
            </button>
          </div>
        </section>

        <section className="flex-1 flex gap-6 min-h-0">
          <div className="flex-1 bg-[#FEFAE0] rounded-[2rem] border border-[#E9EDC9] p-8 overflow-y-auto">
            <h4 className="text-xs uppercase tracking-widest font-bold text-[#BC6C25] mb-4">Prompt Master Card</h4>
            <div className="font-mono text-sm space-y-2 text-[#4A5D23]">
              <p>"Ask me one question at a time."</p>
              <p>"Focus on fluency, not perfection."</p>
              <p>"Correct only the most important mistakes."</p>
              <p className="italic border-l-4 border-[#DDA15E] pl-4 mt-4 text-[#283618]">"Let's simulate a work meeting. I'm a TypeScript developer..."</p>
            </div>
          </div>
          <div className="w-80 bg-white rounded-[2rem] border border-[#E6E2D3] p-8 overflow-y-auto">
            <h4 className="text-xs uppercase tracking-widest font-bold text-[#BC6C25] mb-4">Recent Correction</h4>
            <ul className="space-y-4">
              <li className="space-y-1">
                <span className="text-xs line-through text-red-400 font-medium">"I am working with it since yesterday."</span>
                <div className="text-sm font-bold text-[#606C38]">"I've been working on it..."</div>
              </li>
              <li className="space-y-1">
                <span className="text-xs line-through text-red-400 font-medium">"I need to confirm if..."</span>
                <div className="text-sm font-bold text-[#606C38]">"I need to clarify if..."</div>
              </li>
            </ul>
          </div>
        </section>

        {/* Modal Overlay for Sessions */}
        <AnimatePresence>
          {activeSession && (
            <SessionModal 
              sessionType={activeSession} 
              onClose={() => setActiveSession(null)} 
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

// Separate component to handle the chat session state
function SessionModal({ sessionType, onClose }: { sessionType: SessionType, onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isDictating, setIsDictating] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // A ref to store the Gemini chat session instance so history is maintained in SDK
  const chatSessionRef = useRef<any>(null);

  // System Prompts configuration
  const sessionConfig = {
    warmup: {
      title: 'Oral Warm-up',
      system: 'I want to practice English speaking. Please be my conversation partner. Rules: 1. Ask me one question at a time. 2. Wait for my answer. 3. Correct only my most important English mistakes. 4. Give me a more natural version of what I said if needed. 5. Keep the conversation going. 6. Focus on fluency, not perfection. Topic: Talking about my day freely.',
      startMessage: "Hello! Let's get warmed up. How is your day going so far?"
    },
    guided: {
      title: 'Guided Talk',
      system: "Let's practice professional English for software development. Simulate a work conversation with me. Ask me about tasks, bugs, architecture, deadlines, code review, and technical decisions. I am a TypeScript developer. After each answer, correct my English and suggest a more natural way to say it. One question at a time.",
      startMessage: "Good morning! Let's simulate our standup meeting. What are you working on today, and do you have any blockers?"
    },
    review: {
      title: 'Daily Review',
      system: "Act as an English teacher performing a daily review. Evaluate what we have talked about. Since this is just a quick simulation, give me a few quick examples of common Brazilian developer mistakes in English, and 3 short exercises to fix them.",
      startMessage: "It's time for your daily review! Ready to fix some common mistakes?"
    }
  };

  useEffect(() => {
    if (sessionType) {
      setMessages([{ role: 'model', text: sessionConfig[sessionType].startMessage }]);
      initChat();
    }
  }, [sessionType]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const initChat = async () => {
    try {
      const client = getAiClient();
      if (!client) {
        setError('GEMINI_API_KEY is missing. Please configure it in the settings.');
        return;
      }
      if (!sessionType) return;
      
      chatSessionRef.current = await client.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: sessionConfig[sessionType].system,
          temperature: 0.7,
        }
      });
    } catch (err: any) {
      setError(err.message || 'Failed to initialize chat');
    }
  };

  const handleSend = async (textToSend: string = input) => {
    if (!textToSend.trim() || isLoading) return;
    
    const userMsg = textToSend.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsLoading(true);

    try {
      if (!chatSessionRef.current) {
        throw new Error("Chat session not initialized.");
      }
      
      const response = await chatSessionRef.current.sendMessage({
        message: userMsg
      });
      
      setMessages(prev => [...prev, { role: 'model', text: response.text }]);
    } catch (err: any) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'model', text: `Sorry, there was an error: ${err.message}` }]);
    } finally {
      setIsLoading(false);
    }
  };

  // Simple Web Speech API integration
  const toggleDictation = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Speech recognition isn't supported in this browser.");
      return;
    }

    if (isDictating) {
      setIsDictating(false);
      // Let speech end handler catch it, but here we just update UI state.
      return;
    }

    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRec();
    recognition.lang = 'en-US';
    recognition.interimResults = true;

    recognition.onstart = () => setIsDictating(true);
    
    recognition.onresult = (event: any) => {
      let finalTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        }
      }
      if (finalTranscript) {
        // Append instead of replace if they are talking continuously
        setInput(prev => prev + (prev.endsWith(' ') ? '' : ' ') + finalTranscript);
      }
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error", event.error);
      setIsDictating(false);
    };

    recognition.onend = () => {
      setIsDictating(false);
    };

    recognition.start();
  };

  if (!sessionType) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 100 }}
      className="absolute inset-0 z-50 p-6 flex items-center justify-center bg-[#FAF9F6]/80 backdrop-blur-sm"
    >
      <div className="w-full max-w-3xl h-[85vh] bg-white rounded-[2rem] shadow-xl border border-[#E6E2D3] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center px-8 py-6 border-b border-[#E6E2D3] bg-[#F5F2EA]">
          <div>
            <div className="text-xs uppercase tracking-widest font-bold text-[#BC6C25] mb-1">Active Session</div>
            <h2 className="text-2xl font-serif font-bold text-[#283618]">{sessionConfig[sessionType].title}</h2>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/50 text-[#4A5D23] transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Error message */}
        {error && (
          <div className="mx-8 mt-4 p-4 bg-red-50 text-red-800 rounded-xl flex items-center gap-3 text-sm">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        {/* Chat log */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6">
          {messages.map((m, idx) => (
             <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-5 rounded-2xl ${
                  m.role === 'user' 
                    ? 'bg-[#606C38] text-white rounded-tr-sm' 
                    : 'bg-[#F5F2EA] text-[#283618] rounded-tl-sm border border-[#E6E2D3]'
                }`}>
                  <p className="whitespace-pre-wrap leading-relaxed text-[15px]">{m.text}</p>
                </div>
             </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="max-w-[80%] p-5 rounded-2xl bg-[#F5F2EA] text-[#283618] rounded-tl-sm border border-[#E6E2D3] flex items-center gap-2">
                <div className="w-2 h-2 bg-[#606C38] rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-[#606C38] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-[#606C38] rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        <div className="p-6 bg-white border-t border-[#E6E2D3]">
          <div className="flex items-center gap-4 bg-[#F5F2EA] p-3 rounded-[1.5rem] border border-[#E6E2D3] focus-within:border-[#606C38] transition-colors">
            <button 
              onClick={toggleDictation}
              className={`p-3 rounded-full flex items-center justify-center transition-colors ${isDictating ? 'bg-[#BC6C25] text-white animate-pulse' : 'bg-white text-[#4A5D23] hover:bg-[#E6E2D3]'}`}
              title="Dictate (needs microphone permission)"
            >
              {isDictating ? <Mic size={20} /> : <MicOff size={20} />}
            </button>
            <input 
              type="text" 
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder={isDictating ? "Listening..." : "Type or dictate your response..."}
              className="flex-1 bg-transparent border-none outline-none text-[#283618] placeholder:text-[#4A5D23]/50 font-medium"
            />
            <button 
              onClick={() => handleSend()}
              disabled={isLoading || (!input.trim() && !isDictating)}
              className="p-3 bg-[#606C38] text-white rounded-full flex items-center justify-center hover:bg-[#283618] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={20} className="ml-1" />
            </button>
          </div>
          <div className="text-center mt-3 text-xs font-mono text-[#4A5D23]/60">
            Click the microphone to practice your speaking fluency.
          </div>
        </div>
      </div>
    </motion.div>
  );
}
