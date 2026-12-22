import { useState } from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { ArrowRight, CheckCircle2, Package, Sparkles, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DatePicker } from '@/components/ui/date-picker';
import { Input, Textarea } from '@/components/ui/input';
import { STORE_INFO } from '@/data/catalog';
import { parseBulkOrderPrompt } from '@/lib/aiEngine';
import { cn } from '@/lib/utils';

type BulkStep = 'items' | 'contact' | 'review' | 'done';

const ITEM_TYPES = [
  'AA Medallions & Chips',
  'NA Medallions & Chips',
  'Custom Bling Coins',
  'Books & Literature',
  'Greeting & Wallet Cards',
  'Sponsor Gifts & Holders',
];

const QTY_TIERS = ['25–49 units', '50–99 units', '100–249 units', '250+ units'];

export function BulkOrdersPage() {
  const [step, setStep] = useState<BulkStep>('items');
  const [selectedTypes, setSelectedTypes] = useState<string[]>(['AA Medallions & Chips']);
  const [qtyTier, setQtyTier] = useState(QTY_TIERS[1]);
  const [eventDate, setEventDate] = useState<Date | undefined>(undefined);
  const [name, setName] = useState('');
  const [groupName, setGroupName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [refId, setRefId] = useState('');
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiSummary, setAiSummary] = useState('');

  const handleAiAutoFill = (raw?: string) => {
    const text = (raw ?? aiPrompt).trim();
    if (!text) return;
    const parsed = parseBulkOrderPrompt(text);
    setSelectedTypes(parsed.selectedTypes);
    setQtyTier(parsed.qtyTier);
    setNotes(parsed.notes);
    setAiSummary(parsed.summary);
    setError('');
  };

  const toggleType = (label: string) => {
    setSelectedTypes((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label],
    );
  };

  const handleNextFromItems = () => {
    setError('');
    setStep('contact');
  };

  const handleNextFromContact = () => {
    setError('');
    setStep('review');
  };

  const handleSubmit = () => {
    setRefId(`BLK-${Math.floor(10000 + Math.random() * 90000)}`);
    setStep('done');
  };

  if (step === 'done') {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success-soft text-success">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <Badge variant="success" className="mb-2">Request Submitted</Badge>
        <h1 className="font-display text-3xl font-semibold text-foreground">
          Quote Request Received
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Ref <strong className="text-foreground">{refId}</strong> · Our team follows up with availability and group pricing at{' '}
          <strong className="text-foreground">{email}</strong>.
        </p>
        <p className="mt-3 text-xs text-muted-foreground">
          Simulated frontend workflow — no email was actually sent. Real inquiries: {STORE_INFO.email}
        </p>
        <div className="mt-7 flex justify-center gap-2.5">
          <Link to="/shop"><Button>Browse Catalog</Button></Link>
          <Button variant="outline" onClick={() => setStep('items')}>New Request</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="mb-3">
        <Badge variant="secondary" className="mb-2">
          <Users className="mr-1 h-3 w-3" /> Groups · Meetings · Conventions
        </Badge>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Bulk &amp; Group Orders
        </h1>
      </div>

      {/* Stepper */}
      <div className="mb-5 grid grid-cols-3 gap-2 rounded-2xl border border-border bg-card p-1.5">
        {[
          { id: 'items', label: '1. Items' },
          { id: 'contact', label: '2. Details' },
          { id: 'review', label: '3. Review' },
        ].map((s) => (
          <div
            key={s.id}
            className={cn(
              'rounded-xl py-2 text-center text-xs font-semibold',
              step === s.id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground',
            )}
          >
            {s.label}
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-border bg-card p-5 sm:p-7">
        {step === 'items' ? (
          <div className="space-y-6">
            {/* AI Bulk Quote Assistant */}
            <div className="rounded-2xl border border-primary/25 bg-primary-soft/40 p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                <Sparkles className="h-4 w-4 text-primary" />
                AI Bulk Quote Assistant
              </div>
              <p className="text-xs text-muted-foreground">
                Describe your meeting or group needs in plain English and we&apos;ll pre-fill your categories, quantity tier, and notes.
              </p>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Input
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="e.g. Weekly AA meeting of 40 people: 24-hr chips, bronze coins, 15 Big Books"
                  className="h-10 flex-1 bg-card text-xs"
                />
                <Button
                  type="button"
                  size="sm"
                  onClick={() => handleAiAutoFill()}
                  disabled={!aiPrompt.trim()}
                  className="h-10 shrink-0 rounded-full px-4 text-xs"
                >
                  Auto-Fill
                </Button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  'New AA meeting of 40: monthly chips & 15 Big Books',
                  'Treatment center: 120 AA & NA bronze coins + sponsor cards',
                ].map((ex) => (
                  <button
                    key={ex}
                    type="button"
                    onClick={() => {
                      setAiPrompt(ex);
                      handleAiAutoFill(ex);
                    }}
                    className="rounded-full border border-border bg-card px-2.5 py-1 text-[11px] font-medium text-foreground hover:border-primary cursor-pointer"
                  >
                    {ex}
                  </button>
                ))}
              </div>
              {aiSummary ? (
                <p className="text-xs font-semibold text-primary">{aiSummary}</p>
              ) : null}
            </div>

            <div>
              <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                What do you need?
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {ITEM_TYPES.map((item) => {
                  const active = selectedTypes.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleType(item)}
                      className={cn(
                        'flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition-all cursor-pointer',
                        active
                          ? 'border-primary bg-accent text-accent-foreground'
                          : 'border-border bg-surface-subtle text-foreground hover:border-primary/40',
                      )}
                    >
                      <Package className="h-4 w-4 shrink-0" />
                      <span>{item}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Estimated Quantity
              </p>
              <div className="flex flex-wrap gap-2">
                {QTY_TIERS.map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setQtyTier(tier)}
                    className={cn(
                      'rounded-full border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer',
                      qtyTier === tier
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-surface-subtle text-foreground hover:border-primary/50',
                    )}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Needed By Date (Optional)
              </label>
              <DatePicker
                value={eventDate}
                onChange={setEventDate}
                placeholder="Pick a date"
                disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
              />
            </div>

            {error ? <p className="text-xs font-semibold text-destructive">{error}</p> : null}

            <Button size="lg" className="w-full" onClick={handleNextFromItems}>
              Continue <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        ) : null}

        {step === 'contact' ? (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold">Your Name *</label>
                <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Jordan Lee" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Group / Organization</label>
                <Input value={groupName} onChange={(e) => setGroupName(e.target.value)} placeholder="Eastside Fellowship" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Email *</label>
                <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jordan@example.com" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Phone</label>
                <Input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="(212) 555-0192" />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Years, Colors, or Custom Notes</label>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. 50 bronze coins (24 hr to 1 yr), 10 Big Books…"
              />
            </div>

            {error ? <p className="text-xs font-semibold text-destructive">{error}</p> : null}

            <div className="flex gap-2.5">
              <Button variant="outline" size="lg" onClick={() => setStep('items')}>Back</Button>
              <Button size="lg" className="flex-1" onClick={handleNextFromContact}>
                Review Request <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ) : null}

        {step === 'review' ? (
          <div className="space-y-4">
            <h2 className="text-base font-bold text-foreground">Review Quote Summary</h2>
            <div className="space-y-2 rounded-2xl bg-surface-subtle p-4 text-sm">
              <p><strong className="text-foreground">Items:</strong> <span className="text-muted-foreground">{selectedTypes.join(', ')}</span></p>
              <p><strong className="text-foreground">Quantity:</strong> <span className="text-muted-foreground">{qtyTier}</span></p>
              {eventDate ? <p><strong className="text-foreground">Target Date:</strong> <span className="text-muted-foreground">{format(eventDate, 'PPP')}</span></p> : null}
              <p><strong className="text-foreground">Contact:</strong> <span className="text-muted-foreground">{name}{groupName ? ` (${groupName})` : ''} · {email}</span></p>
              {notes ? <p><strong className="text-foreground">Notes:</strong> <span className="text-muted-foreground">{notes}</span></p> : null}
            </div>
            <div className="flex gap-2.5">
              <Button variant="outline" size="lg" onClick={() => setStep('contact')}>Edit</Button>
              <Button size="lg" className="flex-1" onClick={handleSubmit}>Submit Quote Request</Button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
