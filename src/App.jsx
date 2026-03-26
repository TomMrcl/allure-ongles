import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Presentation from './pages/Presentation';
import Photos from './pages/Photos';
import Poses from './pages/Poses';
import Tarifs from './pages/Tarifs';
import RendezVous from './pages/RendezVous';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/presentation" replace />} />
          <Route path="/presentation" element={<Presentation />} />
          <Route path="/photos" element={<Photos />} />
          <Route path="/poses" element={<Poses />} />
          <Route path="/tarifs" element={<Tarifs />} />
          <Route path="/rendez-vous" element={<RendezVous />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}