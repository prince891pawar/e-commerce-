import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import WhatsAppLink from './WhatsAppLink.jsx'

const businessAddress = import.meta.env.VITE_SHOP_ADDRESS
const openingHours = import.meta.env.VITE_OPENING_HOURS
const businessPhone = import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, '')

export default function SiteFooter({ t }) {
  return <footer className="site-footer"><div className="section-wrap footer-main"><div className="footer-brand"><Link className="wordmark footer-wordmark" to="/"><span className="wordmark-flower" aria-hidden="true">✳</span><span>Lahanga <em>Collection</em></span></Link><p>Royal Looks. Beautiful Moments.</p><div className="footer-place"><MapPin size={15} />{t.location}</div></div><div className="footer-links"><p className="eyebrow">EXPLORE</p><Link to="/">{t.nav.home}</Link><Link to="/collection">{t.nav.collection}</Link><Link to="/#how">{t.nav.how}</Link><Link to="/about">{t.nav.about}</Link></div><div className="footer-links"><p className="eyebrow">SAY HELLO</p><Link to="/contact">{t.nav.contact}</Link><p>{businessPhone ? `+${businessPhone}` : t.phone}</p><p>{businessAddress || t.address}</p><p>{openingHours || t.hours}</p><WhatsAppLink className="footer-whatsapp" message="Hello, I would like to enquire about lehenga rental." /></div><div className="footer-links"><p className="eyebrow">INFORMATION</p><Link to="/rental-policy">{t.footerPolicy}</Link><Link to="/privacy">{t.privacy}</Link></div></div><div className="section-wrap footer-bottom"><span>© {new Date().getFullYear()} Lahanga Collection</span><span>Made for moments that matter <i>✳</i></span></div></footer>
}
