import { Sidebar } from "@/components/Sidebar";
import { TopicCard } from "@/components/TopicCard";
import { useCreateConversation } from "@/hooks/use-chat";
import { useLocation } from "wouter";
import { Lock, Mail, Globe, Users, Database, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";

const topics = [
  {
    title: "Strong Passwords",
    description: "Learn how to create unbreakable passwords and manage them securely.",
    icon: Lock,
    color: "#22c55e", // Green
    prompt: "I want to learn about creating strong passwords."
  },
  {
    title: "Phishing Attacks",
    description: "Identify suspicious emails and links before they compromise your data.",
    icon: Mail,
    color: "#ef4444", // Red
    prompt: "How can I identify a phishing email?"
  },
  {
    title: "Safe Browsing",
    description: "Best practices for surfing the web without being tracked or hacked.",
    icon: Globe,
    color: "#3b82f6", // Blue
    prompt: "What are safe browsing practices?"
  },
  {
    title: "Social Engineering",
    description: "Understand how hackers manipulate psychology to steal information.",
    icon: Users,
    color: "#a855f7", // Purple
    prompt: "Tell me about social engineering attacks."
  },
  {
    title: "Data Privacy",
    description: "Protect your personal information from data breaches and leaks.",
    icon: Database,
    color: "#f59e0b", // Amber
    prompt: "How can I protect my personal data online?"
  },
  {
    title: "Malware Defense",
    description: "Recognize signs of infection and how to remove malicious software.",
    icon: ShieldAlert,
    color: "#ec4899", // Pink
    prompt: "How do I defend against malware?"
  }
];

export default function Home() {
  const [, setLocation] = useLocation();
  const createMutation = useCreateConversation();

  const handleTopicClick = (prompt: string, title: string) => {
    createMutation.mutate(title, {
      onSuccess: (newChat) => {
        // We could auto-send the prompt here if we passed it to ChatPage via URL state,
        // but for now let's just create the chat and let the user see a blank slate or maybe we seed it.
        // Better UX: Send the prompt as the first message immediately.
        // We'll rely on the user manually typing or we can redirect to a specific URL with ?prompt=...
        setLocation(`/chat/${newChat.id}?initialPrompt=${encodeURIComponent(prompt)}`);
      }
    });
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground font-sans">
      <Sidebar />
      
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full bg-grid-pattern opacity-20 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="flex-1 overflow-y-auto p-6 md:p-12 z-10">
          <div className="max-w-5xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
                Cybersecurity Awareness
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Your interactive AI assistant for learning online safety. 
                Choose a topic below to start mastering your digital defense.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {topics.map((topic, index) => (
                <motion.div
                  key={topic.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                >
                  <TopicCard 
                    {...topic} 
                    onClick={() => handleTopicClick(topic.prompt, topic.title)}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
