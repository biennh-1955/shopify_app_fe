import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import CustomizationPage from './pages/CustomizationPage';
import TranslationPage from './pages/TranslationPage';
import './index.css';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/customization" element={<CustomizationPage />} />
        <Route path="/translation" element={<TranslationPage />} />
        <Route path="*" element={<Navigate to="/customization" replace />} />
      </Routes>
    </BrowserRouter>
  );
}