import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { ProductsPage } from "./pages/ProductsPage";
import { RawMaterialsPage } from "./pages/RawMaterialsPage";
import { ProductionPlanningPage } from "./pages/ProductionPlanningPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/production-plan" replace />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/raw-materials" element={<RawMaterialsPage />} />
          <Route path="/production-plan" element={<ProductionPlanningPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}