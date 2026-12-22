import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { readStorage, writeStorage } from '@/lib/utils';
import type { CartItem, Product, ShippingOption } from '@/types/store';
import { SHIPPING_OPTIONS } from '@/data/catalog';

interface ToastState {
  id: number;
  message: string;
  tone: 'default' | 'success';
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  theme: 'light' | 'dark';
  shippingId: ShippingOption['id'];
  isCartOpen: boolean;
  isChatOpen: boolean;
  isOnboardingOpen: boolean;
  pendingChatPrompt: string | null;
  toast: ToastState | null;
  cartCount: number;
  subtotal: number;
  shippingCost: number;
  orderTotal: number;
  setCartOpen: (open: boolean) => void;
  setChatOpen: (open: boolean) => void;
  setOnboardingOpen: (open: boolean) => void;
  openChatWithPrompt: (prompt: string) => void;
  clearPendingChatPrompt: () => void;
  setShippingId: (id: ShippingOption['id']) => void;
  addToCart: (product: Product, opts?: { quantity?: number; variant?: string; milestoneNote?: string }) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string, title?: string) => void;
  isWishlisted: (productId: string) => boolean;
  toggleTheme: () => void;
  showToast: (message: string, tone?: 'default' | 'success') => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_KEY = 'choices_cart_v1';
const WISHLIST_KEY = 'choices_wishlist_v1';
const THEME_KEY = 'choices_theme_v1';

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(CART_KEY, []));
  const [wishlist, setWishlist] = useState<string[]>(() => readStorage<string[]>(WISHLIST_KEY, []));
  const [theme, setTheme] = useState<'light' | 'dark'>(() => readStorage<'light' | 'dark'>(THEME_KEY, 'light'));
  const [shippingId, setShippingId] = useState<ShippingOption['id']>('usps-standard');
  const [isCartOpen, setCartOpen] = useState(false);
  const [isChatOpen, setChatOpen] = useState(false);
  const [isOnboardingOpen, setOnboardingOpen] = useState<boolean>(true);
  const [pendingChatPrompt, setPendingChatPrompt] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  const openChatWithPrompt = useCallback((prompt: string) => {
    setPendingChatPrompt(prompt);
    setChatOpen(true);
  }, []);

  const clearPendingChatPrompt = useCallback(() => {
    setPendingChatPrompt(null);
  }, []);

  useEffect(() => {
    writeStorage(CART_KEY, cart);
  }, [cart]);

  useEffect(() => {
    writeStorage(WISHLIST_KEY, wishlist);
  }, [wishlist]);

  useEffect(() => {
    writeStorage(THEME_KEY, theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const showToast = useCallback((message: string, tone: 'default' | 'success' = 'default') => {
    const id = Date.now();
    setToast({ id, message, tone });
    window.setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? null : prev));
    }, 2400);
  }, []);

  const addToCart = useCallback(
    (product: Product, opts?: { quantity?: number; variant?: string; milestoneNote?: string }) => {
      const quantity = Math.max(1, opts?.quantity ?? 1);
      const variant = opts?.variant?.trim() || (product.variants.length > 0 ? product.variants[0] : undefined);
      const milestoneNote = opts?.milestoneNote?.trim() || undefined;
      const key = `${product.id}__${variant ?? 'default'}__${milestoneNote ?? ''}`;

      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + quantity } : item,
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            handle: product.handle,
            title: product.title,
            image: product.image,
            price: product.price,
            quantity,
            variant,
            milestoneNote,
          },
        ];
      });
      showToast('Added to bag', 'success');
    },
    [showToast],
  );

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) => prev.map((item) => (item.key === key ? { ...item, quantity } : item)));
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string, title?: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast('Removed from saved');
          return prev.filter((id) => id !== productId);
        }
        showToast(title ? `Saved ${title.slice(0, 26)}` : 'Saved to wishlist', 'success');
        return [...prev, productId];
      });
    },
    [showToast],
  );

  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const subtotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);

  const shippingCost = useMemo(() => {
    if (subtotal === 0) return 0;
    const opt = SHIPPING_OPTIONS.find((s) => s.id === shippingId) ?? SHIPPING_OPTIONS[0];
    if (opt.freeOver && subtotal >= opt.freeOver) return 0;
    return opt.price;
  }, [subtotal, shippingId]);

  const orderTotal = useMemo(() => subtotal + shippingCost, [subtotal, shippingCost]);

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      theme,
      shippingId,
      isCartOpen,
      isChatOpen,
      isOnboardingOpen,
      pendingChatPrompt,
      toast,
      cartCount,
      subtotal,
      shippingCost,
      orderTotal,
      setCartOpen,
      setChatOpen,
      setOnboardingOpen,
      openChatWithPrompt,
      clearPendingChatPrompt,
      setShippingId,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      toggleTheme,
      showToast,
    }),
    [
      cart,
      wishlist,
      theme,
      shippingId,
      isCartOpen,
      isChatOpen,
      isOnboardingOpen,
      pendingChatPrompt,
      toast,
      cartCount,
      subtotal,
      shippingCost,
      orderTotal,
      addToCart,
      setOnboardingOpen,
      openChatWithPrompt,
      clearPendingChatPrompt,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      toggleTheme,
      showToast,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
