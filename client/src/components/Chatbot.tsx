import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { Link } from "wouter";

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const quickReplies = [
  "Emergency plumbing help",
  "Get a free quote",
  "Your service hours",
  "Common plumbing issues",
];

const botResponses: Record<string, string> = {
  emergency: "For emergency plumbing, call us immediately at (555) 123-4567. We're available 24/7 for urgent issues like burst pipes, major leaks, or sewage backups. Our team typically arrives within 60 minutes!",
  quote: "I'd be happy to help you get a free quote! You can fill out our quote form on the Contact page, or call us at (555) 123-4567. We'll provide a transparent estimate with no hidden fees.",
  hours: "Our regular hours are Monday-Friday 7am-7pm and Saturday 8am-5pm. For emergencies, we're available 24/7 - just call (555) 123-4567 anytime!",
  leak: "Leaks can cause significant damage if left unattended. Turn off the water supply if possible, and call us at (555) 123-4567. We offer same-day service for most leak repairs.",
  drain: "Clogged drains are one of our most common services. We use professional-grade equipment to clear any blockage. Avoid chemical drain cleaners as they can damage pipes. Would you like to schedule a service?",
  water_heater: "We service all types of water heaters - tank and tankless, gas and electric. Common issues include no hot water, strange noises, or leaks around the unit. How old is your water heater?",
  cost: "Our pricing is always transparent with no hidden fees. We provide upfront quotes before any work begins. Service calls start at $79, and we offer competitive rates on all repairs. Want a specific quote?",
  default: "I'm here to help with your plumbing questions! You can ask about our services, emergency repairs, pricing, or request a quote. For immediate assistance, call us at (555) 123-4567.",
};

function getBotResponse(message: string): string {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes("emergency") || lowerMessage.includes("urgent") || lowerMessage.includes("burst")) {
    return botResponses.emergency;
  }
  if (lowerMessage.includes("quote") || lowerMessage.includes("estimate") || lowerMessage.includes("price") || lowerMessage.includes("cost")) {
    return botResponses.quote;
  }
  if (lowerMessage.includes("hour") || lowerMessage.includes("open") || lowerMessage.includes("available") || lowerMessage.includes("time")) {
    return botResponses.hours;
  }
  if (lowerMessage.includes("leak") || lowerMessage.includes("drip") || lowerMessage.includes("water damage")) {
    return botResponses.leak;
  }
  if (lowerMessage.includes("drain") || lowerMessage.includes("clog") || lowerMessage.includes("block") || lowerMessage.includes("slow")) {
    return botResponses.drain;
  }
  if (lowerMessage.includes("water heater") || lowerMessage.includes("hot water") || lowerMessage.includes("heater")) {
    return botResponses.water_heater;
  }
  if (lowerMessage.includes("cost") || lowerMessage.includes("much") || lowerMessage.includes("charge") || lowerMessage.includes("fee")) {
    return botResponses.cost;
  }
  
  return botResponses.default;
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi there! I'm the ClearFlow assistant. How can I help you with your plumbing needs today?",
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: text.trim(),
      isBot: false,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      const botResponse: Message = {
        id: Date.now() + 1,
        text: getBotResponse(text),
        isBot: true,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 500);
  };

  const handleQuickReply = (reply: string) => {
    handleSendMessage(reply);
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-4 right-4 z-50 w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-lg flex items-center justify-center hover:scale-105 transition-transform"
          data-testid="button-chatbot-open"
          aria-label="Open chat"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      )}

      {isOpen && (
        <Card className="fixed bottom-4 right-4 z-50 w-80 md:w-96 h-[500px] flex flex-col shadow-2xl overflow-hidden">
          <div className="bg-primary text-primary-foreground px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">ClearFlow Assistant</h3>
                <p className="text-xs text-primary-foreground/80">Online now</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 hover:bg-primary-foreground/10 rounded-md transition-colors"
              data-testid="button-chatbot-close"
              aria-label="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-end gap-2 ${message.isBot ? "" : "flex-row-reverse"}`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                    message.isBot
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  }`}
                >
                  {message.isBot ? (
                    <Bot className="w-4 h-4" />
                  ) : (
                    <User className="w-4 h-4" />
                  )}
                </div>
                <div
                  className={`max-w-[75%] px-3 py-2 rounded-lg text-sm ${
                    message.isBot
                      ? "bg-muted text-foreground"
                      : "bg-primary text-primary-foreground"
                  }`}
                  data-testid={`message-${message.isBot ? "bot" : "user"}-${message.id}`}
                >
                  {message.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-end gap-2">
                <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-muted px-3 py-2 rounded-lg">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && (
            <div className="px-4 pb-2">
              <p className="text-xs text-muted-foreground mb-2">Quick questions:</p>
              <div className="flex flex-wrap gap-2">
                {quickReplies.map((reply) => (
                  <button
                    key={reply}
                    onClick={() => handleQuickReply(reply)}
                    className="text-xs px-3 py-1.5 bg-muted hover:bg-muted/80 rounded-full transition-colors"
                    data-testid={`button-quick-reply-${reply.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    {reply}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="p-3 border-t border-border bg-background">
            <div className="flex items-center gap-2 mb-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage(inputValue)}
                placeholder="Type your message..."
                className="flex-1"
                data-testid="input-chatbot-message"
              />
              <Button
                size="icon"
                onClick={() => handleSendMessage(inputValue)}
                disabled={!inputValue.trim()}
                data-testid="button-chatbot-send"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="text-xs text-primary hover:underline block text-center"
              data-testid="link-chatbot-quote"
            >
              Or get a free quote now
            </Link>
          </div>
        </Card>
      )}
    </>
  );
}
