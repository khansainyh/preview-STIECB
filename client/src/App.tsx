import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import { PublicLayout } from './layouts/PublicLayout';
import { HomePage } from './pages/HomePage';
import { ProfilPage } from './pages/ProfilPage';
import { AkademikPage } from './pages/AkademikPage';
import { AdmisiPage } from './pages/AdmisiPage';
import { FasilitasPage } from './pages/FasilitasPage';
import { KemitraanPage } from './pages/KemitraanPage';
import { InformasiPage } from './pages/InformasiPage';
import { KontakPage } from './pages/KontakPage';
import { PmbAuthPage } from './pages/PmbAuthPage';
import { CamabaDashboardPage } from './pages/CamabaDashboardPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/profil" element={<Navigate to="/profil/tentang" replace />} />
              <Route path="/profil/:section" element={<ProfilPage />} />
              <Route path="/akademik" element={<AkademikPage />} />
              <Route path="/akademik/:slug" element={<AkademikPage />} />
              <Route path="/fasilitas" element={<FasilitasPage />} />
              <Route path="/kemitraan" element={<KemitraanPage />} />
              <Route path="/admisi" element={<AdmisiPage />} />
              <Route path="/informasi" element={<Navigate to="/informasi/berita" replace />} />
              <Route path="/informasi/:section" element={<InformasiPage />} />
              <Route path="/kontak" element={<KontakPage />} />
            </Route>

            <Route path="/pmb/auth" element={<PmbAuthPage />} />
            <Route path="/pmb/dashboard" element={<CamabaDashboardPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </MotionConfig>
  );
}
