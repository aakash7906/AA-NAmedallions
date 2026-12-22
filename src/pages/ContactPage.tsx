import { useState } from 'react';
import { CheckCircle2, ChevronDown, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';
import { FAQ_ITEMS, STORE_INFO } from '@/data/catalog';
import { cn } from '@/lib/utils';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Product Question');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<string | null>(FAQ_ITEMS[0].id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !message.trim()) {
      setError('Please complete your name, valid email, and message.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-6 sm:px-6 sm:py-10">
      <div>
        <Badge variant="accent" className="mb-2">Upper East Side · NYC</Badge>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Contact &amp; Visit
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Stop by the shop, call us, or send a quick message.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Store info cards */}
        <div className="space-y-3 lg:col-span-2">
          <div className="rounded-3xl border border-border bg-card p-5 space-y-4">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Storefront</p>
                <p className="text-sm font-bold text-foreground">{STORE_INFO.address}</p>
                <p className="text-xs text-muted-foreground">{STORE_INFO.addressLine2}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{STORE_INFO.neighborhood}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Hours</p>
                {STORE_INFO.hours.map((h) => (
                  <p key={h.label} className="text-xs text-foreground">
                    <span className="font-semibold">{h.label}:</span> {h.value}
                  </p>
                ))}
                <p className="mt-1 text-[11px] text-muted-foreground">{STORE_INFO.holidayHours}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Phone</p>
                <a href={STORE_INFO.phoneHref} className="text-sm font-bold text-primary hover:underline">
                  {STORE_INFO.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email</p>
                <a href={`mailto:${STORE_INFO.email}`} className="text-sm font-bold text-primary hover:underline">
                  {STORE_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="rounded-3xl border border-border bg-card p-5 sm:p-7 lg:col-span-3">
          {submitted ? (
            <div className="flex flex-col items-center py-12 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-success-soft text-success">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="font-display text-2xl font-semibold text-foreground">Message Sent</h2>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                Thanks, {name}! This is a simulated preview — for real assistance email {STORE_INFO.email} or call {STORE_INFO.phone}.
              </p>
              <Button
                variant="outline"
                className="mt-6"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                }}
              >
                Send Another Message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-base font-bold text-foreground">Send a Message</h2>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-foreground">Name *</label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-foreground">Email *</label>
                  <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-foreground">Topic</label>
                <div className="flex flex-wrap gap-2">
                  {['Product Question', 'Order & Shipping', 'Custom Bling', 'Bulk Quote'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTopic(t)}
                      className={cn(
                        'rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                        topic === t
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-surface-subtle text-foreground hover:border-primary/40',
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-foreground">Message *</label>
                <Textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help?"
                  rows={4}
                />
              </div>

              {error ? <p className="text-xs font-semibold text-destructive">{error}</p> : null}

              <Button type="submit" size="lg" className="w-full sm:w-auto">
                Send Message
              </Button>
            </form>
          )}
        </div>
      </div>

      {/* FAQ Accordion */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
          Frequently Asked Questions
        </h2>
        <div className="divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaq === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-foreground hover:bg-muted/40 cursor-pointer"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 shrink-0 text-muted-foreground transition-transform',
                      isOpen && 'rotate-180',
                    )}
                  />
                </button>
                {isOpen ? (
                  <p className="px-5 pb-4 text-sm leading-relaxed text-muted-foreground">
                    {item.answer}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
