import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SpeciesProvider } from "@/contexts/SpeciesContext";
import { Layout } from "@/components/Layout";
import { Dashboard } from "@/pages/Dashboard";
import { Emergency } from "@/pages/Emergency";
import { EmergencyDetail } from "@/pages/EmergencyDetail";
import { Vitals } from "@/pages/Vitals";
import { Contacts } from "@/pages/Contacts";
import { Resources } from "@/pages/Resources";
import { Shop } from "@/pages/Shop";
import { NotFound } from "@/pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <SpeciesProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/emergency" element={<Emergency />} />
            <Route path="/emergency/:id" element={<EmergencyDetail />} />
            <Route path="/vitals" element={<Vitals />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </SpeciesProvider>
    </BrowserRouter>
  );
}
