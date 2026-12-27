import { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, Flower2, MapPin, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import PlaceholderArt from '../components/PlaceholderArt.jsx'
import ProductCard from '../components/ProductCard.jsx'
import WhatsAppLink from '../components/WhatsAppLink.jsx'
import { useCatalog } from '../hooks/useCatalog.js'
import { getHomepageHeroImage } from '../lib/siteSettings.js'

const categories = ['Bridal Lehenga', 'Engagement Lehenga', 'Reception Lehenga', 'Party Wear Lehenga']
const categoryColors = [['#650d24', '#d6b984'], ['#735035', '#e4c995'], ['#752d3f', '#cda294'], ['#853d56', '#d8b6a2']]
const categoryPhotos = {
  'Bridal Lehenga': '/bridal-category-photo.png',
  'Engagement Lehenga': '/engagement-category-photo.png',
  'Reception Lehenga': '/reception-category-photo.png',
  'Party Wear Lehenga': '/party-category-photo.png',
}

export default function Home({ t, lang }) {
  const { products, loading: catalogLoading, error: catalogError, reload } = useCatalog()
  const [heroImage, setHeroImage] = useState(null)
  useEffect(() => { let active = true; getHomepageHeroImage().then((image) => { if (active) setHeroImage(image) }); return () => { active = false } }, [])
  const featuredProducts = [...products].filter((product) => product.isFeatured && product.isActive !== false).sort((a, b) => a.name.localeCompare(b.name)).slice(0, 8)

  return <main>
    <section className="hero section-wrap">
      <div className="hero-copy"><p className="eyebrow"><span className="eyebrow-line" />{t.label}</p><h1>{t.hero}</h1><p className="hero-description">{t.intro}</p><p className="hero-tagline">{t.tagline}</p>
        <div className="hero-buttons"><Link className="button button-maroon" to="/collection">{t.explore}<ArrowRight size={17} /></Link><WhatsAppLink className="button button-outline" message={`Hello Neha Lehenga Collection, I would like to enquire about lehenga rental in Navegaon.`}>{t.enquire}</WhatsAppLink></div>
        <div className="hero-note"><span className="note-mark">✳</span><span>{lang === 'hi' ? 'नवेगांव में प्रीमियम लहंगा किराया' : 'A local rental boutique in Navegaon'}</span></div>
      </div>
      <div className="hero-visual"><div className="hero-image-wrap"><img className="hero-photo" src={heroImage?.src || '/hero-approved-bridal.png'} alt={lang === 'hi' ? 'नेहा लहंगा कलेक्शन की ब्राइडल लहंगा तस्वीर' : 'Bridal lehenga model for Neha Lehenga Collection'} fetchPriority="high" /><span className="hero-image-note">{lang === 'hi' ? 'स्वीकृत ब्राइडल तस्वीर' : 'APPROVED BRIDAL PHOTOGRAPH'}</span></div><div className="hero-ornament"><Sparkles size={17} /><span>{lang === 'hi' ? 'आपके खास मौके के लिए' : 'For your special occasion'}</span></div><span className="hero-side-text">NEHA LEHENGA COLLECTION · NAVEGAON</span></div>
      <a className="scroll-cue" href="#categories"><ArrowDown size={15} /> {lang === 'hi' ? 'कलेक्शन देखें' : 'DISCOVER THE COLLECTION'}</a>
    </section>

    <section className="categories-section" id="categories"><div className="section-wrap"><div className="section-heading"><div><p className="eyebrow">{lang === 'hi' ? 'हर खास पल के लिए' : 'A LOOK FOR EVERY MOMENT'}</p><h2>{t.categories}</h2></div><span className="section-index">01 — 04</span></div>
      <div className="category-grid">{categories.map((category, index) => <Link className="category-card" to={`/collection?category=${encodeURIComponent(category)}`} key={category}><PlaceholderArt name={t.categoryNames[category]} src={categoryPhotos[category]} colors={categoryColors[index]} className="category-art category-photo-fixed" loading="lazy" /><div className="category-overlay"><span className="category-number">0{index + 1}</span><div><p>{t.occasionShort[index]}</p><h3>{t.categoryNames[category]}</h3><span className="category-explore">{lang === 'hi' ? 'देखें' : 'EXPLORE'} <ArrowRight size={13} /></span></div></div></Link>)}</div>
    </div></section>

    <section className="featured-section section-wrap" id="featured"><div className="section-heading"><div><p className="eyebrow">{lang === 'hi' ? 'पसंद से चुने हुए अंदाज़' : 'HANDPICKED FOR YOUR CELEBRATION'}</p><h2>{t.featured}</h2><p className="section-subtitle">{t.signatureSubtitle}</p></div><Link className="text-link collection-link" to="/collection">{t.viewAll} <ArrowRight size={16} /></Link></div>
      {catalogLoading ? <p className="catalog-message" role="status">{t.catalog.loading}</p> : catalogError ? <div className="catalog-message catalog-error" role="alert"><p>{catalogError.code === 'CONFIG_MISSING' ? t.catalog.config : t.catalog.error}</p>{catalogError.code !== 'CONFIG_MISSING' && <button type="button" className="text-link" onClick={reload}>{t.catalog.retry}<ArrowRight size={14} /></button>}</div> : featuredProducts.length ? <><div className="product-grid signature-grid">{featuredProducts.map((product) => <ProductCard key={product.id} product={product} t={t} lang={lang} />)}</div><div className="signature-all"><Link className="button button-outline" to="/collection">{t.signatureExplore}<ArrowRight size={16} /></Link></div></> : <div className="signature-empty"><Flower2 size={34} strokeWidth={1} /><p>{t.signatureEmpty}</p><Link className="button button-maroon" to="/collection">{t.signatureExplore}<ArrowRight size={16} /></Link></div>}
    </section>

    <section className="how-section" id="how"><div className="section-wrap how-inner"><div className="how-intro"><p className="eyebrow">{lang === 'hi' ? 'आसान किराया प्रक्रिया' : 'A SIMPLE, PERSONAL EXPERIENCE'}</p><h2>{t.howTitle}</h2><p>{lang === 'hi' ? 'चार आसान कदमों में अपने मौके का अंदाज़ चुनें।' : 'Four thoughtful steps to your occasion look.'}</p><span className="how-flower"><Flower2 size={74} strokeWidth={0.7} /></span></div><div className="steps-list">{t.steps.map((step, index) => <div className="step" key={step}><span className="step-number">0{index + 1}</span><p>{step}</p><span className="step-icon" aria-hidden="true">{['✧', '↗', '✓', '✳'][index]}</span></div>)}</div></div></section>

    <section className="about-section section-wrap" id="about"><div className="about-art-wrap"><PlaceholderArt name={lang === 'hi' ? 'नेहा लहंगा कलेक्शन · ब्राइडल फोटो' : 'Neha Lehenga Collection · bridal fashion photograph'} src="/about-feature-photo.png" colors={['#650d24', '#c5a059']} className="about-art about-photo" /><div className="about-seal">N<span>✳</span>L</div></div><div className="about-copy"><p className="eyebrow">{lang === 'hi' ? 'नवेगांव की एक बुटीक' : 'A BOUTIQUE IN NAVEGAON'}</p><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p><div className="about-location"><MapPin size={17} /><span>{t.location}</span></div><Link to="/about" className="text-link">{lang === 'hi' ? 'हमारे बारे में' : 'More about us'} <ArrowRight size={15} /></Link></div></section>

    <section className="contact-band"><div className="section-wrap contact-band-inner"><div><p className="eyebrow">{lang === 'hi' ? 'आपका अगला खास मौका यहीं से' : 'YOUR NEXT OCCASION STARTS HERE'}</p><h2>{t.contactTitle}</h2><p>{t.contactSub}</p></div><WhatsAppLink className="button button-ivory" message="Hello Neha Lehenga Collection, I would like to enquire about lehenga rental." >{t.enquire}</WhatsAppLink></div></section>
  </main>
}
