import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LayoutComponent from './components/Layout';
import DashboardPage from './pages/DashboardPage';
import AssetsPage from './pages/AssetsPage';
import AssetDetailPage from './pages/AssetDetailPage';
import MaintenancePage from './pages/MaintenancePage';
import QrCenterPage from './pages/QrCenterPage';
import ProjectPage from './pages/ProjectPage';
import { AppProvider } from './context/AppContext';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route element={<LayoutComponent />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/varliklar" element={<AssetsPage />} />
            <Route path="/varlik/yeni" element={<AssetsPage newAsset />} />
            <Route path="/varlik/:id" element={<AssetDetailPage />} />
            <Route path="/varlik/:id/duzenle" element={<AssetsPage editMode />} />
            <Route path="/bakim" element={<MaintenancePage />} />
            <Route path="/qr" element={<QrCenterPage />} />
            <Route path="/proje" element={<ProjectPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
