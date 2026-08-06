import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PaginaInicial from './pages/PaginaInicial';
import PaginaGuiaAvamec from './pages/PaginaGuiaAvamec';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PaginaInicial />} />
        <Route path="/cadastro-avamec" element={<PaginaGuiaAvamec />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
