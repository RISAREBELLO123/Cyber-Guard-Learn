import { Link, useLocation } from "wouter";
import { useConversations, useCreateConversation, useDeleteConversation } from "@/hooks/use-chat";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Plus, 
  MessageSquare, 
  Trash2, 
  ShieldCheck, 
  Menu 
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Sidebar() {
  const [location, setLocation] = useLocation();
  const { data: conversations, isLoading } = useConversations();
  const createMutation = useCreateConversation();
  const deleteMutation = useDeleteConversation();
  const [isOpen, setIsOpen] = useState(false);

  const handleNewChat = () => {
    createMutation.mutate("New Chat", {
      onSuccess: (newChat) => {
        setLocation(`/chat/${newChat.id}`);
        setIsOpen(false);
      }
    });
  };

  const handleDelete = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    e.preventDefault();
    if (confirm("Are you sure you want to delete this chat?")) {
      deleteMutation.mutate(id, {
        onSuccess: () => {
          if (location === `/chat/${id}`) {
            setLocation("/");
          }
        }
      });
    }
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-card/50 backdrop-blur-xl border-r border-border/50">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-primary/10 rounded-lg">
            <ShieldCheck className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="font-display font-bold text-lg leading-none tracking-tight">
              CyberGuard
            </h1>
            <span className="text-xs text-muted-foreground">AI Security Assistant</span>
          </div>
        </div>

        <Button 
          onClick={handleNewChat} 
          disabled={createMutation.isPending}
          className="w-full gap-2 shadow-lg shadow-primary/20 transition-all hover:scale-[1.02]"
        >
          <Plus className="w-4 h-4" />
          New Chat
        </Button>
      </div>

      <div className="px-4 pb-2">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 mb-2">History</h3>
      </div>

      <ScrollArea className="flex-1 px-4 pb-4">
        <div className="space-y-1">
          {isLoading ? (
            <div className="text-sm text-muted-foreground text-center py-4">Loading...</div>
          ) : conversations?.length === 0 ? (
            <div className="text-sm text-muted-foreground text-center py-8 italic">
              No conversations yet.
            </div>
          ) : (
            conversations?.map((chat) => (
              <Link key={chat.id} href={`/chat/${chat.id}`}>
                <div 
                  className={cn(
                    "group flex items-center justify-between p-3 rounded-lg text-sm transition-all cursor-pointer hover:bg-white/5",
                    location === `/chat/${chat.id}` 
                      ? "bg-primary/10 text-primary font-medium border border-primary/20 shadow-sm" 
                      : "text-muted-foreground"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <MessageSquare className="w-4 h-4 shrink-0" />
                    <span className="truncate">{chat.title || "Untitled Chat"}</span>
                  </div>
                  <button
                    onClick={(e) => handleDelete(e, chat.id)}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:bg-destructive/20 hover:text-destructive rounded transition-all"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </Link>
            ))
          )}
        </div>
      </ScrollArea>
      
      <div className="p-4 border-t border-border/50">
        <div className="text-xs text-muted-foreground text-center">
          Secure. Private. Educational.
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Trigger */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button size="icon" variant="outline" className="bg-background/80 backdrop-blur-md">
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-80 bg-background border-r border-border/50">
            <SidebarContent />
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-72 h-screen sticky top-0">
        <SidebarContent />
      </div>
    </>
  );
}
