import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import SiteHeader from './components/SiteHeader.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import WhatsAppLink from './components/WhatsAppLink.jsx'
import Home from './pages/Home.jsx'
import { AboutPage, CollectionPage, ContactPage, NotReady, ProductPage } from './pages/PlaceholderPage.jsx'
import { AdminDashboardPage, AdminLoginPage, AdminProductFormPage, AdminProductsPage } from './pages/AdminPages.jsx'
import { ProtectedAdmin } from './components/AdminRoute.jsx'
import { AdminAuthProvider } from './contexts/AdminAuthContext.jsx'
import { translations } from './locales/translations.js'
import { AdminBookingCreatePage, AdminBookingDetailPage, AdminBookingsPage } from './pages/AdminBookingPages.jsx'

export default function App() {
  const [lang, setLangState] = useState(() => localStorage.getItem('lahanga-language') === 'hi' ? 'hi' : 'en')
  const setLang = (next) => { localStorage.setItem('lahanga-language', next); setLangState(next) }
  const t = translations[lang]
  const location = useLocation()
  const adminArea = location.pathname.startsWith('/admin')
  useEffect(() => { document.documentElement.lang = lang === 'hi' ? 'hi' : 'en' }, [lang])
  return <AdminAuthProvider>{!adminArea && <SiteHeader t={t} lang={lang} setLang={setLang} />}<Routes>
    <Route path="/" element={<Home t={t} lang={lang} />} />
    <Route path="/collection" element={<CollectionPage t={t} lang={lang} />} />
    <Route path="/collection/:slug" element={<ProductPage t={t} lang={lang} />} />
    <Route path="/about" element={<AboutPage t={t} />} />
    <Route path="/contact" element={<ContactPage t={t} />} />
    <Route path="/admin/login" element={<AdminLoginPage t={t} />} />
    <Route path="/admin/dashboard" element={<ProtectedAdmin t={t}><AdminDashboardPage t={t} lang={lang} setLang={setLang} /></ProtectedAdmin>} />
    <Route path="/admin/products" element={<ProtectedAdmin t={t}><AdminProductsPage t={t} lang={lang} setLang={setLang} /></ProtectedAdmin>} />
    <Route path="/admin/products/new" element={<ProtectedAdmin t={t}><AdminProductFormPage t={t} lang={lang} setLang={setLang} /></ProtectedAdmin>} />
    <Route path="/admin/products/:id/edit" element={<ProtectedAdmin t={t}><AdminProductFormPage t={t} lang={lang} setLang={setLang} edit /></ProtectedAdmin>} />
    <Route path="/admin/bookings" element={<ProtectedAdmin t={t}><AdminBookingsPage t={t} lang={lang} setLang={setLang} /></ProtectedAdmin>} />
    <Route path="/admin/bookings/new" element={<ProtectedAdmin t={t}><AdminBookingCreatePage t={t} lang={lang} setLang={setLang} /></ProtectedAdmin>} />
    <Route path="/admin/bookings/:id" element={<ProtectedAdmin t={t}><AdminBookingDetailPage t={t} lang={lang} setLang={setLang} /></ProtectedAdmin>} />
    <Route path="/rental-policy" element={<NotReady t={t} />} />
    <Route path="/privacy" element={<NotReady t={t} />} />
    <Route path="*" element={<NotReady t={t} />} />
  </Routes>{!adminArea && <><SiteFooter t={t} /><WhatsAppLink className="floating-whatsapp" floating message={`Hello ${t.brand}, I would like to enquire about lehenga rental.`} /></>}</AdminAuthProvider>
}
