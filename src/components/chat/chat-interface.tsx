
'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import Image from 'next/image';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  Bot,
  Code,
  Globe,
  Loader,
  Send,
  User,
  Image as ImageIcon,
  FileText,
  Paperclip,
  Mic,
  Square,
} from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { generateChatResponse } from '@/ai/flows/generate-chat-response';
import {
  suggestQuickActions,
  SuggestQuickActionsOutput,
} from '@/ai/flows/suggest-quick-actions';
import { useDebounce } from '@/hooks/use-debounce';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
}

const quickActions = [
  {
    action: 'generate-code',
    label: 'Generate Code',
    icon: <Code />,
  },
  {
    action: 'generate-image',
    label: 'Generate Image',
    icon: <ImageIcon />,
  },
  {
    action: 'summarize-text',
    label: 'Summarize',
    icon: <FileText />,
  },
  {
    action: 'launch-app',
    label: 'Launch App',
    icon: <Globe />,
  },
];

const ChatMessage = ({ message }: { message: Message }) => {
  const isUser = message.sender === 'user';
  return (
    <div className={cn('flex items-start gap-3', isUser && 'justify-end')}>
      <div
        className={cn(
          'flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center',
          isUser ? 'bg-primary text-primary-foreground' : 'bg-card'
        )}
      >
        {isUser ? <User size={18} /> : <Bot size={18} />}
      </div>
      <div
        className={cn(
          'max-w-[75%] rounded-2xl p-3.5',
          isUser
            ? 'bg-primary text-primary-foreground rounded-br-none'
            : 'bg-card text-card-foreground rounded-bl-none'
        )}
      >
        <p className="text-base">{message.text}</p>
      </div>
    </div>
  );
};

const LoadingIndicator = () => (
  <div className="flex items-center gap-3">
    <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-card">
      <Bot size={18} />
    </div>
    <div className="bg-card rounded-2xl p-3.5 rounded-bl-none">
      <Loader className="w-5 h-5 animate-spin" />
    </div>
  </div>
);

const MessageList = React.memo(function MessageList({
  messages,
  isLoading,
}: {
  messages: Message[];
  isLoading: boolean;
}) {
  return (
    <div className="space-y-4 pr-4">
      {messages.map((msg: any) => (
        <ChatMessage key={msg.id} message={msg} />
      ))}
      {isLoading && <LoadingIndicator />}
    </div>
  );
});

export default function ChatInterface() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [typingMessage, setTypingMessage] = useState<Message | null>(null);
  const [suggestedActions, setSuggestedActions] = useState<
    SuggestQuickActionsOutput['suggestedActions']
  >([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationFrameIdRef = useRef<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);


  const debouncedMessage = useDebounce(message, 500);

  useEffect(() => {
    async function getSuggestions() {
      if (debouncedMessage.trim().length > 2) {
        const { suggestedActions } = await suggestQuickActions({
          userInput: debouncedMessage,
          availableActions: quickActions.map((qa) => qa.action),
        });
        setSuggestedActions(suggestedActions);
      } else {
        setSuggestedActions([]);
      }
    }
    getSuggestions();
  }, [debouncedMessage]);

  useEffect(() => {
    if (typingMessage) {
      const words = typingMessage.text.split(' ');
      let currentWordIndex = 0;

      const intervalId = setInterval(() => {
        if (currentWordIndex < words.length) {
          setMessages(prevMessages => {
            const newMessages = [...prevMessages];
            const lastMessage = newMessages[newMessages.length - 1];
            if (lastMessage && lastMessage.sender === 'ai') {
              lastMessage.text = words.slice(0, currentWordIndex + 1).join(' ');
            }
            return newMessages;
          });
          currentWordIndex++;
        } else {
          clearInterval(intervalId);
          setTypingMessage(null);
        }
      }, 50); // Adjust typing speed here

      return () => clearInterval(intervalId);
    }
  }, [typingMessage]);

  const handleSend = useCallback(async () => {
    if (!message.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: message,
      sender: 'user',
    };
    setMessages((prev) => [...prev, userMessage]);
    setMessage('');
    setIsLoading(true);

    if (textareaRef.current) {
      textareaRef.current.style.height = '48px';
    }

    try {
      const { response } = await generateChatResponse({ message });
      const aiMessage: Message = {
        id: Date.now().toString() + '-ai',
        text: '',
        sender: 'ai',
      };
      setMessages((prev) => [...prev, aiMessage]);
      setTypingMessage({ ...aiMessage, text: response });
    } catch (error) {
      console.error('Error generating chat response:', error);
      const errorMessage: Message = {
        id: Date.now().toString() + '-error',
        text: 'Sorry, something went wrong. Please try again.',
        sender: 'ai',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [message]);
  
  const visualize = () => {
    if (!analyserRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const canvasCtx = canvas.getContext('2d');
    if (!canvasCtx) return;

    const bufferLength = analyserRef.current.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      animationFrameIdRef.current = requestAnimationFrame(draw);

      analyserRef.current?.getByteTimeDomainData(dataArray);
      
      canvasCtx.clearRect(0, 0, canvas.width, canvas.height);
      canvasCtx.lineWidth = 2;
      canvasCtx.strokeStyle = 'rgb(167, 139, 250)';
      canvasCtx.beginPath();

      const sliceWidth = (canvas.width * 1.0) / bufferLength;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const v = dataArray[i] / 128.0;
        const y = (v * canvas.height) / 2;

        if (i === 0) {
          canvasCtx.moveTo(x, y);
        } else {
          canvasCtx.lineTo(x, y);
        }

        x += sliceWidth;
      }

      canvasCtx.lineTo(canvas.width, canvas.height / 2);
      canvasCtx.stroke();
    };

    draw();
  };
  
  const stopRecording = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    if (animationFrameIdRef.current) {
      cancelAnimationFrame(animationFrameIdRef.current);
      animationFrameIdRef.current = null;
    }
    if (canvasRef.current) {
      const canvasCtx = canvasRef.current.getContext('2d');
      canvasCtx?.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
    analyserRef.current = null;
    setIsRecording(false);
  }, []);
  
  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioContextRef.current = audioContext;
      
      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 2048;
      source.connect(analyser);
      analyserRef.current = analyser;

      setIsRecording(true);
      visualize();

    } catch (err) {
      console.error('Error accessing microphone:', err);
      // Handle error (e.g., show a toast to the user)
    }
  }, []);

  const handleMicClick = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  useEffect(() => {
    return () => {
      stopRecording();
    };
  }, [stopRecording]);

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col items-center text-center">
      

      <h1 className="text-5xl font-bold font-headline text-white mb-2 pt-12">
        Nexa AI
      </h1>
      <p className="text-lg text-neutral-300 max-w-xl mx-auto">
        Your intelligent desktop assistant, ready to supercharge your
        productivity.
      </p>

      <div className="mt-8 w-full p-2 rounded-2xl bg-card/20 backdrop-blur-sm border border-border/20 shadow-2xl">
        <ScrollArea
          className="w-full h-[50vh] p-4"
          scrollHideDelay={0}
        >
          <MessageList messages={messages} isLoading={isLoading && !typingMessage} />
        </ScrollArea>

        <div className="relative p-2 border-t border-border/20">
          {suggestedActions.length > 0 && (
            <div className="flex items-center gap-2 mb-2 px-2">
              {quickActions
                .filter((qa) => suggestedActions.includes(qa.action))
                .map((qa) => (
                  <Button
                    key={qa.action}
                    variant="outline"
                    size="sm"
                    className="bg-card/50 border-border/50 hover:bg-card/80"
                  >
                    {qa.icon}
                    <span>{qa.label}</span>
                  </Button>
                ))}
            </div>
          )}
           {isRecording && (
            <div className="relative w-full h-14 mb-2">
              <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full"
              />
            </div>
          )}
          <div className="flex items-start gap-3 p-2">
             <Button
              size="icon"
              variant="ghost"
              className="rounded-full w-9 h-9 text-neutral-400 hover:bg-transparent hover:text-white flex-shrink-0"
            >
              <Paperclip className="w-5 h-5" />
            </Button>
            <Textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                const el = e.target;
                el.style.height = "auto";
                el.style.height = Math.min(el.scrollHeight, 200) + "px";
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Type your request to Nexa..."
              className={cn(
                'w-full resize-none bg-transparent',
                'text-white text-base placeholder:text-neutral-400',
                'focus-visible:ring-0 focus-visible:ring-offset-0 border-none min-h-[40px] p-2'
              )}
            />
            <Button
              size="icon"
              variant="ghost"
              className="rounded-full w-9 h-9 text-neutral-400 hover:bg-transparent hover:text-white flex-shrink-0"
              onClick={handleMicClick}
            >
              {isRecording ? <Square className="w-5 h-5 text-red-500" /> : <Mic className="w-5 h-5" />}
            </Button>
            <Button
              type="submit"
              size="icon"
              className="rounded-full w-9 h-9 bg-primary hover:bg-primary/90 disabled:opacity-50 flex-shrink-0"
              onClick={handleSend}
              disabled={isLoading || !message.trim()}
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
