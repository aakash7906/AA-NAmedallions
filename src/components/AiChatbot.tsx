import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  Plus,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useStore } from '@/context/StoreContext';
import { generateAssistantReply, type ChatMessage } from '@/lib/aiEngine';
import { cn, formatPrice } from '@/lib/utils';

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: "Hi! I'm the Choices AI Assistant. Ask me about AA & NA medallions, milestone gift ideas, engraving notes, store hours, or describe a group order for an instant bulk quote.",
};

const BOTTOM_SUGGESTIONS = [
  '1 Year AA medallion',
  'Funny gift for sponsee under $20',
  'Glow in the dark NA coin',
  'Store hours & NYC pickup',
  'Shipping & returns',
];

export function AiChatbot() {
  const navigate = useNavigate();
  const {
    isChatOpen,
    setChatOpen,
    pendingChatPrompt,
    clearPendingChatPrompt,
    addToCart,
  } = useStore();

  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const sendMessage = (rawText: string) => {
    const text = rawText.trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    window.setTimeout(() => {
      const reply = generateAssistantReply(text);
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        ...reply,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 260);
  };

  useEffect(() => {
    if (isChatOpen && pendingChatPrompt) {
      const prompt = pendingChatPrompt;
      clearPendingChatPrompt();
      const timer = window.setTimeout(() => sendMessage(prompt), 0);
      return () => window.clearTimeout(timer);
    }
  }, [isChatOpen, pendingChatPrompt, clearPendingChatPrompt]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, isChatOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setInput('');
  };

  return (
    <>
      {/* Floating Trigger */}
      {!isChatOpen ? (
        <button
          type="button"
          onClick={() => setChatOpen(true)}
          aria-label="Open Choices AI Assistant"
          className="fixed bottom-24 right-4 z-40 flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-xs font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105 cursor-pointer md:bottom-6 md:right-6"
        >
         
          <span>Choice AI</span>
        </button>
      ) : null}

      {/* Full-Screen Chat UI */}
      {isChatOpen ? (
        <section
          aria-label="Choices AI Assistant"
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex flex-col bg-background text-foreground"
        >
          {/* Top Header */}
          <header className="flex shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-4 py-3 pt-safe">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold leading-tight text-foreground">
                  Choices AI Assistant
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  Milestones, gifts &amp; bulk quote helper
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setChatOpen(false);
                  navigate('/bulk-orders');
                }}
                className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-muted cursor-pointer"
              >
                Bulk Quote
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset conversation"
                title="Reset chat"
                className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close AI Assistant"
                className="flex h-9 w-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </header>

          {/* Messages Area */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-4 overflow-y-auto px-4 py-5"
          >
            <div className="mx-auto max-w-2xl space-y-4">
              {messages.map((msg, idx) =>
                msg.role === 'assistant' ? (
                  <div key={msg.id} className="flex items-start gap-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-2xs">
                      <Bot className="h-4 w-4" />
                    </div>

                    <div className="min-w-0 flex-1 space-y-2.5">
                      <div className="rounded-2xl border border-border bg-card p-3.5 shadow-2xs">
                        <span className="mb-2 inline-block rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground">
                          Choices AI
                        </span>
                        <p className="whitespace-pre-line text-sm leading-relaxed text-foreground">
                          {msg.text}
                        </p>
                      </div>

                      {idx === 0 ? (
                        <button
                          type="button"
                          onClick={() => {
                            setChatOpen(false);
                            navigate('/bulk-orders');
                          }}
                          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:bg-accent cursor-pointer"
                        >
                          Open Bulk Quote <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      ) : null}

                      {/* Inline Product Cards */}
                      {msg.products && msg.products.length > 0 ? (
                        <div className="space-y-2">
                          {msg.products.map((product) => (
                            <div
                              key={product.id}
                              className="flex items-center gap-3 rounded-2xl border border-border bg-card p-2.5 shadow-2xs"
                            >
                              <Link
                                to={`/product/${product.handle}`}
                                onClick={() => setChatOpen(false)}
                                className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-media-bg p-1"
                              >
                                <img
                                  src={product.image}
                                  alt={product.title}
                                  className="h-full w-full object-contain"
                                />
                              </Link>
                              <div className="min-w-0 flex-1">
                                <Link
                                  to={`/product/${product.handle}`}
                                  onClick={() => setChatOpen(false)}
                                  className="block truncate text-xs font-semibold text-foreground hover:text-primary sm:text-sm"
                                >
                                  {product.title}
                                </Link>
                                <p className="text-xs font-bold text-primary">
                                  {formatPrice(product.price)}
                                </p>
                              </div>
                              <Button
                                size="sm"
                                variant="secondary"
                                className="h-8 shrink-0 rounded-full px-3 text-xs"
                                disabled={!product.available}
                                onClick={() => addToCart(product)}
                              >
                                <Plus className="mr-1 h-3.5 w-3.5" />
                                Add
                              </Button>
                            </div>
                          ))}
                        </div>
                      ) : null}

                      {/* Contextual Quick Replies */}
                      {msg.quickReplies && msg.quickReplies.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                          {msg.quickReplies.map((qr) => (
                            <button
                              key={qr}
                              type="button"
                              onClick={() => sendMessage(qr)}
                              className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:bg-accent cursor-pointer"
                            >
                              {qr}
                            </button>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>
                ) : (
                  <div key={msg.id} className="flex justify-end">
                    <div className="max-w-[82%] whitespace-pre-line rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-sm leading-relaxed text-primary-foreground">
                      {msg.text}
                    </div>
                  </div>
                ),
              )}

              {isTyping ? (
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-2xl border border-border bg-card px-3.5 py-2.5 text-xs text-muted-foreground">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                    Thinking…
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          {/* Sticky Bottom Suggestions + Composer */}
          <div className="shrink-0 border-t border-border bg-card pb-safe">
            <div className="mx-auto max-w-2xl">
              <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 pt-3 pb-2">
                {BOTTOM_SUGGESTIONS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className={cn(
                      'shrink-0 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:bg-accent cursor-pointer',
                    )}
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 px-4 pb-3 pt-1"
              >
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about medallions, gifts, or bulk quote..."
                  aria-label="Message Choices AI Assistant"
                  className="h-11 flex-1 rounded-full bg-background px-4 text-sm"
                />
                <Button
                  type="submit"
                  size="icon"
                  disabled={!input.trim() || isTyping}
                  aria-label="Send message"
                  className="h-11 w-11 shrink-0 rounded-full"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
