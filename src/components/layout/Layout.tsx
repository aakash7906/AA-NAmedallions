import { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { AiChatbot } from '@/components/AiChatbot';
import { CartDrawer } from '@/components/CartDrawer';
import { OnboardingScreen } from '@/components/OnboardingScreen';
import { SearchSheet } from '@/components/SearchSheet';
import { SplashScreen } from '@/components/SplashScreen';
import { DesktopDeviceFrame } from '@/components/layout/DesktopDeviceFrame';
import { Header } from '@/components/layout/Header';
import { MobileTabBar } from '@/components/layout/MobileTabBar';
import { useStore } from '@/context/StoreContext';
import { cn } from '@/lib/utils';

export function Layout() {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const { toast, isOnboardingOpen, setOnboardingOpen } = useStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  const hideHeader = pathname === '/profile';
  const hideTabBar = pathname.startsWith('/product/');

  useEffect(() => {
    if (window.self !== window.top) {
      document.documentElement.classList.add('in-device-frame');
    }
    return () => {
      document.documentElement.classList.remove('in-device-frame');
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, search]);

  return (
    <DesktopDeviceFrame>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        {!hideHeader ? <Header onOpenSearch={() => setSearchOpen(true)} /> : null}

        <main
          className={cn(
            'flex-1',
            !hideHeader && 'pt-14 sm:pt-16',
            !hideTabBar && 'pb-24 md:pb-0',
          )}
        >
          <Outlet />
        </main>

        {!hideTabBar ? <MobileTabBar /> : null}
        <CartDrawer />
        <AiChatbot />
        <SearchSheet open={searchOpen} onClose={() => setSearchOpen(false)} />
        {showSplash ? <SplashScreen onComplete={() => setShowSplash(false)} /> : null}
        {!showSplash && isOnboardingOpen ? (
          <OnboardingScreen
            onFinish={() => {
              setOnboardingOpen(false);
              if (pathname !== '/') {
                navigate('/');
              }
            }}
          />
        ) : null}

        {toast ? (
          <div
            role="status"
            aria-live="polite"
            className="pointer-events-none fixed left-1/2 top-16 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-inverted px-4 py-2 text-xs font-semibold text-inverted-foreground shadow-lg"
          >
            {toast.tone === 'success' ? (
              <CheckCircle2 className="h-4 w-4 text-secondary" />
            ) : null}
            {toast.message}
          </div>
        ) : null}
      </div>
    </DesktopDeviceFrame>
  );
}
