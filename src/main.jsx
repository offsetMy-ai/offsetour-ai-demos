import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import './index.css'

// Demo dashboards
import AgencyDashboard from './demos/agency/AgencyDashboard'
import LawFirmDashboard from './demos/law-firm/LawFirmDashboard'
import AccountingDashboard from './demos/accounting/AccountingDashboard'

// Onboarding
import OnboardingForm from './OnboardingForm'

// Style previews
import StylePreviews from './demos/style-previews/StylePreviews'
import MinimalLightDemo from './demos/style-previews/MinimalLightDemo'
import SoftGradientDemo from './demos/style-previews/SoftGradientDemo'
import WarmProfessionalDemo from './demos/style-previews/WarmProfessionalDemo'
import NotionDemo from './demos/style-previews/NotionDemo'
import GlassMorphismDemo from './demos/style-previews/GlassMorphismDemo'
import BoldModernDemo from './demos/style-previews/BoldModernDemo'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/agency" element={<AgencyDashboard />} />
        <Route path="/law-firm" element={<LawFirmDashboard />} />
        <Route path="/accounting" element={<AccountingDashboard />} />
        <Route path="/onboarding" element={<OnboardingForm />} />

        {/* Style Previews */}
        <Route path="/styles" element={<StylePreviews />} />
        <Route path="/style/minimal-light" element={<MinimalLightDemo />} />
        <Route path="/style/soft-gradient" element={<SoftGradientDemo />} />
        <Route path="/style/warm-professional" element={<WarmProfessionalDemo />} />
        <Route path="/style/notion" element={<NotionDemo />} />
        <Route path="/style/glass-morphism" element={<GlassMorphismDemo />} />
        <Route path="/style/bold-modern" element={<BoldModernDemo />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
