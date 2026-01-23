import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { Link } from "wouter";
import { BUSINESS_INFO } from "@/lib/config";

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const quickReplies = [
  "What items do you accept?",
  "Same-day availability?",
  "How does scheduling work?",
  "Pricing explanation",
];

const botResponses: Record<string, string> = {
  items: "We accept almost anything! Furniture, appliances, yard waste, construction debris, and more. We cannot accept hazardous materials like paint, chemicals, or tires in some cases. Call us to confirm specific items!",
  availability: "We often have same-day or next-day availability! The best way to secure a slot is to Schedule Online or call us at " + BUSINESS_INFO.phone + ".",
  scheduling: "It's easy! 1. Schedule a request online. 2. We'll call/text to confirm a time and give an estimate. 3. We show up and haul it away!",
  pricing: "Pricing is based on the volume of junk and the type of items. We provide a free estimate over the phone and confirm the final price on-site. No hidden fees!",
  default: "Hi! I'm the L.E.M assistant. I can help with pricing, item questions, or scheduling. You can also call/text us at " + BUSINESS_INFO.phone + ".",
};

function getBotResponse(message: string): string {
  const lowerMessage = message.toLowerCase();
  if (lowerMessage.includes("item") || lowerMessage.includes("accept")) return botResponses.items;
  if (lowerMessage.includes("day") || lowerMessage.includes("available") || lowerMessage.includes("today")) return botResponses.availability;
  if (lowerMessage.includes("schedule") || lowerMessage.includes("work") || lowerMessage.includes("how")) return botResponses.scheduling;
  if (lowerMessage.includes("price") || lowerMessage.includes("cost") || lowerMessage.includes("much")) return botResponses.pricing;
  return botResponses.default;
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi! Need some junk removed? I'm here to help you get started with L.E.M Junk Removal.",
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
    const userMessage: Message = { id: Date.now(), text: text.trim(), isBot: false, timestamp: new Date() };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);
    setTimeout(() => {
      const botResponse: Message = { id: Date.now() + 1, text: getBotResponse(text), isBot: true, timestamp: new Date() };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <>
      {!isOpen && (
        <button onClick={() => setIsOpen(true)} className="fixed bottom-4 right-4 z-50 w-14 h-14 bg-green-600 text-white rounded-full shadow-lg flex items-center justify-center hover:scale-105 transition-transform">
          <MessageCircle className="w-6 h-6" />
        </button>
      )}
      {isOpen && (
        <Card className="fixed bottom-4 right-4 z-50 w-80 md:w-96 h-[500px] flex flex-col shadow-2xl overflow-hidden border-green-100">
          <div className="bg-green-600 text-white px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bot className="w-5 h-5" />
              <div>
                <h3 className="font-semibold text-sm">L.E.M Assistant</h3>
                <p className="text-xs opacity-80">We're here to help</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-white/10 rounded"><X className="w-5 h-5" /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background">
            {messages.map((m) => (
              <div key={m.id} className={`flex items-end gap-2 ${m.isBot ? "" : "flex-row-reverse"}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${m.isBot ? "bg-green-600 text-white" : "bg-muted"}`}>
                  {m.isBot ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>
                <div className={`max-w-[75%] px-3 py-2 rounded-lg text-sm ${m.isBot ? "bg-muted" : "bg-green-600 text-white"}`}>{m.text}</div>
              </div>
            ))}
            {isTyping && (
              <div className="flex items-end gap-2">
                <div className="w-7 h-7 rounded-full bg-green-600 text-white flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-muted px-3 py-2 rounded-lg">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          <div className="p-3 border-t bg-background">
            <div className="flex flex-wrap gap-2 mb-2">
              {quickReplies.map((r) => (
                <button key={r} onClick={() => handleSendMessage(r)} className="text-[10px] px-2 py-1 bg-muted hover:bg-muted/80 rounded-full transition-colors">{r}</button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <Input value={inputValue} onChange={(e) => setInputValue(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleSendMessage(inputValue)} placeholder="Ask a question..." className="flex-1" />
              <Button size="icon" className="bg-green-600" onClick={() => handleSendMessage(inputValue)} disabled={!inputValue.trim()}><Send className="w-4 h-4" /></Button>
            </div>
            <div className="mt-2 text-[10px] text-center text-muted-foreground">
              For immediate booking, call or text <a href={`tel:${BUSINESS_INFO.phoneNumeric}`} className="text-green-600 font-bold">{BUSINESS_INFO.phone}</a>
            </div>
          </div>
        </Card>
      )}
    </>
  );
}
