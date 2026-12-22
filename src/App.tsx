import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { StoreProvider } from '@/context/StoreContext';
import { AboutPage } from '@/pages/AboutPage';
import { BagCheckoutPage } from '@/pages/BagCheckoutPage';
import { BulkOrdersPage } from '@/pages/BulkOrdersPage';
import { CategoriesPage } from '@/pages/CategoriesPage';
import { ContactPage } from '@/pages/ContactPage';
import { GalleryPage } from '@/pages/GalleryPage';
import { HomePage } from '@/pages/HomePage';
import { ProductDetailPage } from '@/pages/ProductDetailPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { ShopPage } from '@/pages/ShopPage';
import { WishlistPage } from '@/pages/WishlistPage';

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/shop/:category" element={<ShopPage />} />
            <Route path="/product/:handle" element={<ProductDetailPage />} />
            <Route path="/bag" element={<BagCheckoutPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/bulk-orders" element={<BulkOrdersPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  );
}
