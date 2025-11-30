
'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Bot, Loader, Send, User } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { generateChatResponse } from '@/ai/flows/generate-chat-response';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
}

const useAutoScroll = (ref: React.RefObject<HTMLDivElement>, dependencies: any[]) => {
  useEffect(() => {
    if (ref.current) {
      ref.current.scrollTop = ref.current.scrollHeight;
    }
  }, [ref, ...dependencies]);
};


const ChatMessage = React.memo(({ message }: { message: Message }) => {
  const isUser = message.sender === 'user';
  return (
    <div className={cn('flex items-start gap-3', isUser && 'justify-end')}>
      {!isUser && (
        <div
          className='flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-card'
        >
          <Bot size={18} />
        </div>
      )}
      <div
        className={cn(
          'max-w-[80%] rounded-2xl p-3.5 text-left',
          isUser
            ? 'bg-primary text-primary-foreground rounded-br-none'
            : 'bg-card text-card-foreground rounded-bl-none'
        )}
      >
        {isUser ? (
          <p className="text-base">{message.text}</p>
        ) : (
          <ReactMarkdown
            className="prose prose-invert prose-p:my-4 prose-li:my-2 prose-headings:text-lg prose-hr:my-4"
          >
            {message.text}
          </ReactMarkdown>
        )}
      </div>
      {isUser && (
         <div
          className='flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-primary text-primary-foreground'
        >
          <User size={18} />
        </div>
      )}
    </div>
  );
});
ChatMessage.displayName = 'ChatMessage';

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
    <div className="space-y-6 pr-4">
      {messages.map((msg) => (
        <ChatMessage key={msg.id} message={msg} />
      ))}
      {isLoading && <LoadingIndicator />}
    </div>
  );
});
MessageList.displayName = 'MessageList';


export default function ChatInterface() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isChatExpanded, setIsChatExpanded] = useState(false);
  const [typingMessage, setTypingMessage] = useState<Message | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const animationFrameIdRef = useRef<number | null>(null);

  useAutoScroll(scrollAreaRef, [messages, typingMessage]);
  
  const handleSend = useCallback(async () => {
    if (!message.trim()) return;

    if (!isChatExpanded) {
      setIsChatExpanded(true);
    }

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
  }, [message, isChatExpanded]);

  useEffect(() => {
    if (typingMessage) {
      const words = typingMessage.text.split(' ');
      let currentWordIndex = 0;
      let startTime: number | null = null;
      const typingSpeed = 50; // ms per word

      const type = (timestamp: number) => {
        if (startTime === null) {
          startTime = timestamp;
        }

        const elapsedTime = timestamp - startTime;
        const wordsToShow = Math.floor(elapsedTime / typingSpeed);

        if (wordsToShow > currentWordIndex && currentWordIndex < words.length) {
          currentWordIndex = Math.min(wordsToShow, words.length);
          const partialText = words.slice(0, currentWordIndex).join(' ');

          setMessages(prevMessages =>
            prevMessages.map(msg =>
              msg.id === typingMessage.id ? { ...msg, text: partialText } : msg
            )
          );
        }

        if (currentWordIndex < words.length) {
          animationFrameIdRef.current = requestAnimationFrame(type);
        } else {
          setTypingMessage(null);
          if (animationFrameIdRef.current) {
            cancelAnimationFrame(animationFrameIdRef.current);
          }
        }
      };

      animationFrameIdRef.current = requestAnimationFrame(type);

      return () => {
        if (animationFrameIdRef.current) {
          cancelAnimationFrame(animationFrameIdRef.current);
        }
      };
    }
  }, [typingMessage]);
  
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
          className={cn(
            'w-full p-4 transition-all duration-500 ease-in-out',
            isChatExpanded ? 'h-[50vh]' : 'h-[auto] max-h-[50vh]'
          )}
          scrollHideDelay={0}
          viewportRef={scrollAreaRef}
        >
          <MessageList messages={messages} isLoading={isLoading && !typingMessage} />
        </ScrollArea>

        <div className="relative p-2 border-t border-border/20">
          <div className="flex items-start gap-2 p-2">
            <Textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                const el = e.target;
                el.style.height = "auto";
                el.style.height = Math.min(el.scrollHeight, 120) + "px";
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
              rows={1}
            />
            <div className="self-end">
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
    </div>
  );
}

    