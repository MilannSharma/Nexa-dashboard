
"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  ImageIcon,
  FileUp,
  MonitorIcon,
  CircleUserRound,
  ArrowUpIcon,
  Paperclip,
  Code2,
  Palette,
  Layers,
  Rocket,
  Loader2,
} from "lucide-react";
import { useDebounce } from "@/hooks/use-debounce";
import { suggestQuickActions } from "@/ai/flows/suggest-quick-actions";
import { generateChatResponse } from "@/ai/flows/generate-chat-response";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Message {
  id: string;
  text: string;
  sender: "user" | "nexa";
}

interface AutoResizeProps {
  minHeight: number;
  maxHeight?: number;
}

function useAutoResizeTextarea({ minHeight, maxHeight }: AutoResizeProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const adjustHeight = useCallback(
    (reset?: boolean) => {
      const textarea = textareaRef.current;
      if (!textarea) return;

      if (reset) {
        textarea.style.height = `${minHeight}px`;
        return;
      }

      // Reset height to minHeight before calculating the new height
      textarea.style.height = `${minHeight}px`;
      const newHeight = Math.max(
        minHeight,
        Math.min(textarea.scrollHeight, maxHeight ?? Infinity)
      );
      textarea.style.height = `${newHeight}px`;
    },
    [minHeight, maxHeight]
  );

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = `${minHeight}px`;
    }
  }, [minHeight]);

  return { textareaRef, adjustHeight };
}

const ALL_QUICK_ACTIONS: { [key: string]: { icon: React.ReactNode } } = {
  "Generate Code": { icon: <Code2 className="w-4 h-4" /> },
  "Launch App": { icon: <Rocket className="w-4 h-4" /> },
  "UI Components": { icon: <Layers className="w-4 h-4" /> },
  "Theme Ideas": { icon: <Palette className="w-4 h-4" /> },
  "User Dashboard": { icon: <CircleUserRound className="w-4 h-4" /> },
  "Landing Page": { icon: <MonitorIcon className="w-4 h-4" /> },
  "Upload Docs": { icon: <FileUp className="w-4 h-4" /> },
  "Image Assets": { icon: <ImageIcon className="w-4 h-4" /> },
};

const DEFAULT_QUICK_ACTIONS = [
  "Generate Code",
  "Theme Ideas",
  "UI Components",
  "Landing Page",
];

const SUBTITLES = ["Desktop Assistant", "Personal Assistant"];

export default function ChatInterface() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { textareaRef, adjustHeight } = useAutoResizeTextarea({
    minHeight: 48,
    maxHeight: 200,
  });
  const [suggestedActions, setSuggestedActions] = useState<string[]>(DEFAULT_QUICK_ACTIONS);
  const debouncedMessage = useDebounce(message, 500);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const [subtitleIndex, setSubtitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSubtitleIndex((prevIndex) => (prevIndex + 1) % SUBTITLES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);


  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    const getSuggestions = async () => {
      if (debouncedMessage.trim().length > 2) {
        try {
          const result = await suggestQuickActions({
            userInput: debouncedMessage,
            availableActions: Object.keys(ALL_QUICK_ACTIONS),
          });
          if (result.suggestedActions && result.suggestedActions.length > 0) {
            setSuggestedActions(result.suggestedActions);
          } else {
            setSuggestedActions(DEFAULT_QUICK_ACTIONS);
          }
        } catch (error) {
          console.error("Error suggesting quick actions:", error);
          setSuggestedActions(DEFAULT_QUICK_ACTIONS);
        }
      } else {
        setSuggestedActions(DEFAULT_QUICK_ACTIONS);
      }
    };
    getSuggestions();
  }, [debouncedMessage]);

  const handleSend = async () => {
    if (!message.trim()) return;

    const newUserMessage: Message = {
      id: `user-${Date.now()}`,
      text: message,
      sender: "user",
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setMessage("");
    adjustHeight(true);
    setIsLoading(true);

    try {
      const result = await generateChatResponse({ message: newUserMessage.text });
      const nexaResponse: Message = {
        id: `nexa-${Date.now()}`,
        text: result.response,
        sender: "nexa",
      };
      setMessages((prev) => [...prev, nexaResponse]);
    } catch (error) {
      console.error("Error generating response:", error);
      const errorResponse: Message = {
        id: `nexa-error-${Date.now()}`,
        text: "Sorry, I'm having trouble connecting. Please try again later.",
        sender: "nexa",
      };
      setMessages((prev) => [...prev, errorResponse]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickActionClick = (action: string) => {
    setMessage(action);
    textareaRef.current?.focus();
  };

  const ChatInput = () => (
    <div className="w-full">
      <div className="relative bg-black/60 backdrop-blur-md rounded-xl border border-neutral-700">
        <Textarea
          ref={textareaRef}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            adjustHeight();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              if (message.trim()) handleSend();
            }
          }}
          placeholder="Type your request to Nexa..."
          className={cn(
            "w-full px-4 py-3.5 pr-12 resize-none border-none",
            "bg-transparent text-white text-base",
            "focus-visible:ring-0 focus-visible:ring-offset-0",
            "placeholder:text-neutral-400 min-h-[48px]"
          )}
          style={{ overflow: "hidden" }}
        />
        <div className="absolute bottom-3 right-3 flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:text-white hover:bg-neutral-700 h-8 w-8"
          >
            <Paperclip className="w-4 h-4" />
            <span className="sr-only">Attach file</span>
          </Button>
          <Button
            onClick={handleSend}
            disabled={!message.trim() || isLoading}
            size="icon"
            className="h-8 w-8 bg-neutral-700 text-neutral-400 hover:bg-neutral-600 disabled:bg-neutral-700 disabled:text-neutral-400 disabled:cursor-not-allowed"
          >
            <ArrowUpIcon className="w-4 h-4" />
            <span className="sr-only">Send</span>
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-center flex-wrap gap-2 sm:gap-3 mt-6">
        {suggestedActions.map((label) => {
          const action = ALL_QUICK_ACTIONS[label];
          if (!action) return null;
          return (
            <QuickAction
              key={label}
              icon={action.icon}
              label={label}
              onClick={() => handleQuickActionClick(label)}
            />
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-3xl flex flex-col h-full pt-4 pb-4">
        {messages.length === 0 ? (
          <div className="flex-grow flex flex-col justify-center items-center">
            <div className="text-center mb-8">
                <h1 className="text-5xl sm:text-6xl font-bold font-headline text-white drop-shadow-md">
                  Nexa <span className="text-primary">{SUBTITLES[subtitleIndex]}</span>
                </h1>
                <p className="mt-2 text-neutral-200 text-sm sm:text-base">
                Build something amazing — just start typing below.
                </p>
            </div>
            <div className="w-full">
              <ChatInput />
            </div>
          </div>
        ) : (
           <div className="flex-grow flex flex-col justify-end">
            <ScrollArea className="w-full h-[50vh]" ref={scrollAreaRef}>
                <div className="space-y-4 pr-4">
                {messages.map((msg) => (
                    <ChatMessage key={msg.id} message={msg} />
                ))}
                {isLoading && <LoadingIndicator />}
                </div>
            </ScrollArea>
            <div className="mt-auto pt-4">
              <ChatInput />
            </div>
           </div>
        )}
    </div>
  );
}

interface ChatMessageProps {
  message: Message;
}

function ChatMessage({ message }: ChatMessageProps) {
  const isNexa = message.sender === 'nexa';
  const logo = PlaceHolderImages.find((img) => img.id === 'nexa-logo');
  return (
    <div className={cn('flex items-start gap-3', isNexa ? 'justify-start' : 'justify-end')}>
      {isNexa && logo && (
         <Image
            src={logo.imageUrl}
            alt="Nexa"
            width={32}
            height={32}
            className="rounded-full flex-shrink-0"
            data-ai-hint={logo.imageHint}
          />
      )}
      <div
        className={cn(
          'max-w-md rounded-2xl p-3',
          isNexa
            ? 'bg-muted rounded-tl-none text-foreground'
            : 'bg-primary rounded-br-none text-primary-foreground'
        )}
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
      </div>
       {!isNexa && <CircleUserRound className="w-8 h-8 text-neutral-300 flex-shrink-0" />}
    </div>
  );
}

function LoadingIndicator() {
  const logo = PlaceHolderImages.find((img) => img.id === 'nexa-logo');
  return (
    <div className="flex items-center gap-3 justify-start">
        {logo && (
         <Image
            src={logo.imageUrl}
            alt="Nexa"
            width={32}
            height={32}
            className="rounded-full"
          />
      )}
      <div className="bg-muted rounded-2xl p-3 rounded-tl-none">
        <Loader2 className="w-5 h-5 text-foreground animate-spin" />
      </div>
    </div>
  );
}

interface QuickActionProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}

function QuickAction({ icon, label, onClick }: QuickActionProps) {
  return (
    <Button
      variant="outline"
      onClick={onClick}
      className="flex items-center gap-2 rounded-full border-neutral-700 bg-black/50 text-neutral-300 hover:text-white hover:bg-neutral-700"
    >
      {icon}
      <span className="text-xs font-medium">{label}</span>
    </Button>
  );
}

    