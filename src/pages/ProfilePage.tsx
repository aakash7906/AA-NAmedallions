import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronRight,
  Clock,
  Images,
  Info,
  LogIn,
  LogOut,
  Mail,
  MapPin,
  Package,
  Pencil,
  Phone,
  User,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet } from '@/components/ui/sheet';
import { useStore } from '@/context/StoreContext';
import { STORE_INFO } from '@/data/catalog';
import { readStorage, writeStorage } from '@/lib/utils';

const CURRENT_YEAR = new Date().getFullYear();
const PROFILE_STORAGE_KEY = 'choices_profile_v1';

interface ProfileData {
  name: string;
  email: string;
  community: string;
  location: string;
  signedIn: boolean;
}

const DEFAULT_PROFILE: ProfileData = {
  name: 'Alex Rivera',
  email: 'alex.rivera@example.com',
  community: 'Recovery Community · 1 Yr',
  location: 'Upper East Side, NY',
  signedIn: true,
};

export function ProfilePage() {
  const navigate = useNavigate();
  const { showToast } = useStore();

  const [profile, setProfile] = useState<ProfileData>(() =>
    readStorage<ProfileData>(PROFILE_STORAGE_KEY, DEFAULT_PROFILE),
  );
  const [editOpen, setEditOpen] = useState(false);
  const [draft, setDraft] = useState<Omit<ProfileData, 'signedIn'>>({
    name: profile.name,
    email: profile.email,
    community: profile.community,
    location: profile.location,
  });
  const [formError, setFormError] = useState('');

  const persistProfile = (next: ProfileData) => {
    setProfile(next);
    writeStorage(PROFILE_STORAGE_KEY, next);
  };

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  const openEditSheet = () => {
    setDraft({
      name: profile.name,
      email: profile.email,
      community: profile.community,
      location: profile.location,
    });
    setFormError('');
    setEditOpen(true);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = draft.name.trim();
    const trimmedEmail = draft.email.trim();
    if (!trimmedName) {
      setFormError('Please enter your name.');
      return;
    }
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    persistProfile({
      name: trimmedName,
      email: trimmedEmail || DEFAULT_PROFILE.email,
      community: draft.community.trim() || 'Recovery Community',
      location: draft.location.trim() || 'New York, NY',
      signedIn: true,
    });
    setEditOpen(false);
    showToast('Profile updated', 'success');
  };

  const handleAuthToggle = () => {
    if (profile.signedIn) {
      persistProfile({ ...profile, signedIn: false });
      showToast('Signed out');
    } else {
      persistProfile({ ...profile, signedIn: true });
      showToast(`Welcome back, ${profile.name.split(' ')[0]}`, 'success');
    }
  };

  const menuItems = [
    {
      to: '/bulk-orders',
      icon: Package,
      title: 'Bulk & Group Orders',
      subtitle: 'Medallions, chips & literature for groups',
    },
    {
      to: '/gallery',
      icon: Images,
      title: 'Gallery',
      subtitle: 'Curated medallions, books & recovery gifts',
    },
    {
      to: '/about',
      icon: Info,
      title: 'About Us',
      subtitle: `Est. 1990 · ${STORE_INFO.yearsServing} yrs · ${STORE_INFO.tagline}`,
    },
    {
      to: '/contact',
      icon: Mail,
      title: 'Contact & Directions',
      subtitle: `${STORE_INFO.address} · ${STORE_INFO.email}`,
    },
  ] as const;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Bar matching reference layout */}
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-xl items-center justify-between gap-3 px-4 sm:h-16">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleBack}
              aria-label="Go back"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground shadow-xs transition-colors hover:bg-muted"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <h1 className="font-display text-lg font-semibold tracking-tight text-foreground">
              My Profile
            </h1>
          </div>

          <button
            type="button"
            onClick={openEditSheet}
            aria-label="Edit profile"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-primary bg-secondary text-secondary-foreground shadow-xs transition-transform hover:scale-[1.03] active:scale-95"
          >
            <User className="h-[18px] w-[18px]" />
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-xl space-y-4 px-4 pb-8 pt-5">
        {/* Profile Summary Card */}
        <section className="overflow-hidden rounded-3xl border border-border bg-card shadow-xs">
          <div className="flex items-center gap-3.5 p-4 sm:p-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-primary/25 bg-primary-soft text-primary">
              <User className="h-7 w-7 stroke-[1.75]" />
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="truncate text-lg font-bold tracking-tight text-foreground">
                {profile.signedIn ? profile.name : 'Choices Guest'}
              </h2>
              <p className="truncate text-sm text-muted-foreground">
                {profile.signedIn ? profile.email : 'Sign in to keep your preferences'}
              </p>
            </div>

            <button
              type="button"
              onClick={openEditSheet}
              aria-label="Edit profile details"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-muted text-foreground transition-colors hover:bg-accent hover:text-primary"
            >
              <Pencil className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-border bg-surface-subtle/60 px-4 py-3 text-xs sm:px-5">
            <span className="truncate font-medium text-muted-foreground">
              {profile.signedIn ? profile.community : STORE_INFO.tagline}
            </span>
            <span className="flex shrink-0 items-center gap-1.5 font-medium text-foreground">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              <span className="max-w-[140px] truncate sm:max-w-none">
                {profile.signedIn ? profile.location : 'New York, NY'}
              </span>
            </span>
          </div>
        </section>

        {/* Grouped Menu List Card */}
        <section
          aria-label="Account and store menu"
          className="divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card shadow-xs"
        >
          {menuItems.map(({ to, icon: Icon, title, subtitle }) => (
            <Link
              key={to}
              to={to}
              className="flex items-center gap-3.5 px-4 py-3.5 transition-colors hover:bg-muted/50 active:bg-muted sm:px-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-foreground">{title}</p>
                <p className="truncate text-xs text-muted-foreground">{subtitle}</p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            </Link>
          ))}
        </section>

        {/* Log Out / Sign In Button */}
        <button
          type="button"
          onClick={handleAuthToggle}
          className={
            profile.signedIn
              ? 'flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-destructive/25 bg-destructive/10 text-sm font-semibold text-destructive transition-colors hover:bg-destructive/15 active:scale-[0.99]'
              : 'flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-primary/25 bg-primary-soft text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground active:scale-[0.99]'
          }
        >
          {profile.signedIn ? (
            <>
              <LogOut className="h-4 w-4" />
              Log Out
            </>
          ) : (
            <>
              <LogIn className="h-4 w-4" />
              Sign In
            </>
          )}
        </button>

        {/* Footer Information — Brand, NYC Store, Hours & Socials */}
        <section
          aria-label="Store information"
          className="overflow-hidden rounded-3xl border border-border bg-secondary text-secondary-foreground shadow-xs"
        >
          <div className="space-y-3 p-4 sm:p-5">
            <img
              src="/brand/choices-logo.png"
              alt={STORE_INFO.name}
              className="h-11 w-auto object-contain dark:brightness-0 dark:invert"
            />
            <p className="text-xs leading-relaxed text-secondary-foreground/85">
              Serving the recovery community for {STORE_INFO.yearsServing} years with medallions,
              literature, crystals, cards &amp; gifts.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {STORE_INFO.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-secondary-foreground/20 px-2.5 py-1 text-[10px] font-semibold transition-colors hover:bg-secondary-foreground hover:text-secondary"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 border-t border-secondary-foreground/15 p-4 text-xs text-secondary-foreground/90 sm:p-5">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-secondary-foreground">
              NYC Store
            </h3>

            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>
                <span className="block font-semibold">
                  {STORE_INFO.address}, {STORE_INFO.addressLine2}
                </span>
                <span className="block text-[11px] opacity-80">{STORE_INFO.neighborhood}</span>
              </span>
            </p>

            <p className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 shrink-0" />
              <a href={STORE_INFO.phoneHref} className="font-semibold hover:underline">
                {STORE_INFO.phone}
              </a>
            </p>

            <p className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 shrink-0" />
              <a href={`mailto:${STORE_INFO.email}`} className="font-semibold hover:underline">
                {STORE_INFO.email}
              </a>
            </p>

            <div className="flex items-start gap-2 pt-0.5">
              <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <div className="text-[11px] leading-relaxed opacity-85">
                {STORE_INFO.hours.map((h) => (
                  <p key={h.label}>
                    <span className="font-semibold">{h.label}:</span> {h.value}
                  </p>
                ))}
                <p className="mt-0.5 opacity-80">{STORE_INFO.holidayHours}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-secondary-foreground/15 px-4 py-3 text-center text-[10px] text-secondary-foreground/75 sm:flex sm:items-center sm:justify-between sm:px-5 sm:text-left">
            <p>
              © {CURRENT_YEAR} {STORE_INFO.legalName} dba {STORE_INFO.name}
            </p>
            <p className="mt-0.5 sm:mt-0">{STORE_INFO.email}</p>
          </div>
        </section>
      </div>

      {/* Edit Profile Bottom Sheet */}
      <Sheet
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit Profile"
        subtitle="Saved locally on this device"
        side="bottom"
      >
        <form onSubmit={handleSaveProfile} className="space-y-3.5 p-5">
          <div>
            <label className="mb-1 block text-xs font-semibold text-foreground" htmlFor="profile-name">
              Full Name
            </label>
            <Input
              id="profile-name"
              value={draft.name}
              onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-foreground" htmlFor="profile-email">
              Email Address
            </label>
            <Input
              id="profile-email"
              type="email"
              value={draft.email}
              onChange={(e) => setDraft((d) => ({ ...d, email: e.target.value }))}
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-foreground" htmlFor="profile-community">
              Group or Milestone
            </label>
            <Input
              id="profile-community"
              value={draft.community}
              onChange={(e) => setDraft((d) => ({ ...d, community: e.target.value }))}
              placeholder="e.g. Recovery Community · 1 Yr"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-foreground" htmlFor="profile-location">
              Location
            </label>
            <Input
              id="profile-location"
              value={draft.location}
              onChange={(e) => setDraft((d) => ({ ...d, location: e.target.value }))}
              placeholder="e.g. Upper East Side, NY"
            />
          </div>

          {formError ? (
            <p className="text-xs font-semibold text-destructive">{formError}</p>
          ) : null}

          <div className="flex gap-2.5 pt-1">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => setEditOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Save Changes
            </Button>
          </div>
        </form>
      </Sheet>
    </div>
  );
}
