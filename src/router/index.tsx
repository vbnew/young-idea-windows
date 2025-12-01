// src/router/index.tsx
import { Route, Routes } from 'react-router-dom';
import Home from '../pages/home';
import FormatSvg from '../pages/format-svg';
import PdfToWord from '../pages/pdf-to-word';
import MainLayout from '../layouts/MainLayout';
import GenerateZjhm from '../pages/generate-zjhm';
const Router = () => (
  <Routes>
    {/* 使用 MainLayout 作为公共布局 */}
    <Route path="/" element={<MainLayout />}>
      <Route index element={<Home />} />
      <Route path="pdfToWord" element={<PdfToWord />} />
      <Route path="formatSvg" element={<FormatSvg />} />
      <Route path="generateZjhm" element={<GenerateZjhm />} />
    </Route>

    {/* 使用 SidebarLayout 作为公共布局
    <Route path="/dashboard" element={<SidebarLayout />}>
      <Route index element={<Dashboard />} />
    </Route> */}
  </Routes>
);

export default Router;
