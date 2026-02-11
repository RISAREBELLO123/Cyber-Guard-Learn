import { useEffect, useRef, useState } from "react";
import { useParams, useLocation } from "wouter";
import { useConversation, useChatStream } from "@/hooks/use-chat";
import { Sidebar } from "@/components/Sidebar";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send, Bot, User, Loader2, StopCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export default function ChatPage() {
  const { id } = useParams();
  const conversationId = Number(id);
  const { data: conversation, isLoading } = useConversation(conversationId);
  const [inputValue, setInputValue] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const [location] = useLocation();
  
  // Parse initial prompt from URL query params
  const [hasSentInitial, setHasSentInitial] = useState(false);
  
  const { sendMessage, stopStream, isStreaming, streamedContent } = useChatStream({ 
    conversationId 
  });

  const messages = conversation?.messages || [];
  
  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages.length, streamedContent]);

  // Handle initial prompt from URL (e.g. from Home page)
  useEffect(() => {
    if (!hasSentInitial && !isLoading && conversation) {
      const searchParams = new URLSearchParams(window.location.search);
      const initialPrompt = searchParams.get('initialPrompt');
      
      if (initialPrompt && messages.length === 0) {
        sendMessage(initialPrompt);
        setHasSentInitial(true);
        // Clear the query param without reloading
        window.history.replaceState({}, '', `/chat/${conversationId}`);
      }
    }
  }, [conversationId, conversation, isLoading, messages.length, sendMessage, hasSentInitial]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isStreaming) return;
    
    const content = inputValue;
    setInputValue("");
    await sendMessage(content);
  };

  if (isLoading) {
    return (
      <div className="flex h-screen bg-background text-foreground">
        <Sidebar />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (!conversation) {
    return (
      <div className="flex h-screen bg-background text-foreground">
        <Sidebar />
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <h2 className="text-2xl font-bold mb-2">Conversation Not Found</h2>
          <p className="text-muted-foreground mb-4">This chat may have been deleted.</p>
          <Button onClick={() => window.location.href = '/'}>Go Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background text-foreground font-sans overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 flex flex-col relative min-w-0">
        {/* Header */}
        <header className="h-16 border-b border-border/50 flex items-center px-6 bg-background/50 backdrop-blur-md z-10">
          <h2 className="font-semibold truncate">{conversation.title || "Chat"}</h2>
        </header>

        {/* Messages Area */}
        <ScrollArea className="flex-1 px-4 py-6">
          <div className="max-w-3xl mx-auto space-y-6 pb-4">
            {messages.length === 0 && !isStreaming && (
              <div className="text-center py-20 opacity-50">
                <Bot className="w-16 h-16 mx-auto mb-4 text-primary/50" />
                <h3 className="text-xl font-bold mb-2">CyberGuard Online</h3>
                <p>Ask me anything about cybersecurity, passwords, or online safety.</p>
              </div>
            )}

            {messages.map((msg) => (
              <motion.div 
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "flex gap-4 p-4 rounded-2xl",
                  msg.role === "assistant" ? "bg-card/40 border border-border/50" : "bg-primary/5 ml-12"
                )}
              >
                <Avatar className={cn(
                  "w-8 h-8 mt-1 border border-border",
                  msg.role === "assistant" ? "bg-primary/10" : "bg-accent/10"
                )}>
                  {msg.role === "assistant" ? (
                    <AvatarImage src="/bot-avatar.png" />
                  ) : (
                    <AvatarImage src="/user-avatar.png" />
                  )}
                  <AvatarFallback className={msg.role === "assistant" ? "text-primary" : "text-accent"}>
                    {msg.role === "assistant" ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1 min-w-0 overflow-hidden">
                  <div className="font-medium text-xs text-muted-foreground mb-1 uppercase tracking-wider">
                    {msg.role === "assistant" ? "CyberGuard AI" : "You"}
                  </div>
                  <div className="text-sm leading-relaxed prose prose-invert max-w-none">
                    <MarkdownRenderer content={msg.content} />
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Streaming Message */}
            {isStreaming && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-4 p-4 rounded-2xl bg-card/40 border border-border/50"
              >
                <Avatar className="w-8 h-8 mt-1 border border-border bg-primary/10">
                  <AvatarFallback className="text-primary">
                    <Bot className="w-5 h-5" />
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-xs text-muted-foreground mb-1 uppercase tracking-wider">
                    CyberGuard AI
                  </div>
                  <div className="text-sm leading-relaxed prose prose-invert max-w-none">
                    {streamedContent ? (
                      <MarkdownRenderer content={streamedContent} />
                    ) : (
                      <div className="flex items-center gap-2 text-muted-foreground h-6">
                        <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
            
            <div ref={scrollRef} />
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="p-4 border-t border-border/50 bg-background/50 backdrop-blur-md">
          <div className="max-w-3xl mx-auto">
            <form onSubmit={handleSubmit} className="relative flex items-center gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={isStreaming ? "AI is typing..." : "Ask about cybersecurity..."}
                disabled={isStreaming}
                className="pr-12 py-6 bg-card/50 border-border/50 focus-visible:ring-primary/20"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2">
                {isStreaming ? (
                  <Button 
                    type="button" 
                    size="icon" 
                    variant="ghost" 
                    onClick={stopStream}
                    className="h-8 w-8 hover:bg-destructive/20 hover:text-destructive"
                  >
                    <StopCircle className="w-5 h-5" />
                  </Button>
                ) : (
                  <Button 
                    type="submit" 
                    size="icon" 
                    disabled={!inputValue.trim()} 
                    className="h-8 w-8 bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </form>
            <div className="text-[10px] text-muted-foreground text-center mt-2">
              CyberGuard can make mistakes. Verify critical security information.
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
