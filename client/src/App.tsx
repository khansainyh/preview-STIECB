import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import { PublicLayout } from './layouts/PublicLayout';
import { HomePage } from './pages/HomePage';
import { ProfilPage } from './pages/ProfilPage';
import { AkademikPage } from './pages/AkademikPage';
import { AdmisiPage } from './pages/AdmisiPage';
import { InformasiPage } from './pages/InformasiPage';
import { KontakPage } from './pages/KontakPage';
import { PmbAuthPage } from './pages/PmbAuthPage';
import { CamabaDashboardPage } from './pages/CamabaDashboardPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/profil" element={<Navigate to="/profil/tentang" replace />} />
              <Route path="/profil/:section" element={<ProfilPage />} />
              <Route path="/akademik" element={<AkademikPage />} />
              <Route path="/akademik/:slug" element={<AkademikPage />} />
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
