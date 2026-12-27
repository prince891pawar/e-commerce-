import { ArrowDown, ArrowRight, Flower2, MapPin, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import PlaceholderArt from '../components/PlaceholderArt.jsx'
import ProductCard from '../components/ProductCard.jsx'
import WhatsAppLink from '../components/WhatsAppLink.jsx'
import { useCatalog } from '../hooks/useCatalog.js'

const categories = [
  { category: 'Bridal Lehenga', color: ['#721b34', '#d8917b'] },
  { category: 'Engagement Lehenga', color: ['#b18840', '#f0d39a'] },
  { category: 'Reception Lehenga', color: ['#8c2641', '#dc9988'] },
  { category: 'Party Wear Lehenga', color: ['#a84d70', '#eab3ac'] },
]

export default function Home({ t, lang }) {
  const { products, loading: catalogLoading, error: catalogError, reload } = useCatalog()
  const featuredProducts = products.filter((product) => product.isFeatured)
  return <main>
    <section className="hero section-wrap">
      <div className="hero-copy"><p className="eyebrow"><span className="eyebrow-line" />{t.label}</p><h1>{lang === 'hi' ? <>शाही अंदाज़।<br /><em>खूबसूरत पल।</em></> : <>Royal Looks.<br /><em>Beautiful Moments.</em></>}</h1><p className="hero-description">{t.intro}</p>
        <div className="hero-buttons"><Link className="button button-maroon" to="/collection">{t.explore}<ArrowRight size={17} /></Link><WhatsAppLink className="button button-outline" message="Hello, I would like to enquire about lehenga rental in Navegaon." /></div>
        <div className="hero-note"><span className="note-mark">✳</span><span>{lang === 'hi' ? 'नवेगांव में स्थानीय किराया सेवा' : 'A local rental experience in Navegaon'}</span></div>
      </div>
      <div className="hero-visual"><PlaceholderArt name="Bridal collection" colors={['#742139', '#d5a361']} className="hero-art" loading="eager" /><div className="hero-frame-label"><span>01 / THE OCCASION EDIT</span><span className="label-rule" /></div><div className="hero-stamp"><Sparkles size={17} /><span>Find your<br />celebration look</span></div><span className="hero-side-text">LAHANGA COLLECTION · NAVEGAON</span></div>
      <a className="scroll-cue" href="#categories"><ArrowDown size={15} /> SCROLL TO DISCOVER</a>
    </section>

    <section className="categories-section" id="categories"><div className="section-wrap"><div className="section-heading"><div><p className="eyebrow">A LOOK FOR EVERY MOMENT</p><h2>{t.categories}</h2></div><span className="section-index">01 — 04</span></div>
      <div className="category-grid">{categories.map((cat, i) => <Link className="category-card" to={`/collection?category=${encodeURIComponent(cat.category)}`} key={cat.category}><PlaceholderArt name={t.categoryNames[cat.category]} colors={cat.color} className="category-art" loading="lazy" /><div className="category-overlay"><span className="category-number">0{i + 1}</span><div><p>{t.categoryDetail[i]}</p><h3>{t.categoryNames[cat.category]}</h3></div><span className="category-arrow"><ArrowRight size={17} /></span></div></Link>)}</div>
    </div></section>

    <section className="featured-section section-wrap" id="featured"><div className="section-heading"><div><p className="eyebrow">A LITTLE INSPIRATION</p><h2>{t.featured}</h2><p className="section-subtitle">{catalogError ? catalogError.code === 'CONFIG_MISSING' ? t.catalog.config : t.catalog.error : products.some((product) => product.isDemo) ? t.demo : ''}</p></div><Link className="text-link collection-link" to="/collection">{t.viewAll} <ArrowRight size={16} /></Link></div>
      {catalogLoading ? <p className="catalog-message" role="status">{t.catalog.loading}</p> : catalogError ? <div className="catalog-message catalog-error" role="alert"><p>{catalogError.code === 'CONFIG_MISSING' ? t.catalog.config : t.catalog.error}</p>{catalogError.code !== 'CONFIG_MISSING' && <button type="button" className="text-link" onClick={reload}>{t.catalog.retry}<ArrowRight size={14} /></button>}</div> : featuredProducts.length ? <div className="product-grid">{featuredProducts.map(product => <ProductCard key={product.id} product={product} t={t} lang={lang} />)}</div> : <p className="catalog-message">{t.catalog.noProducts}</p>}
    </section>

    <section className="how-section" id="how"><div className="section-wrap how-inner"><div className="how-intro"><p className="eyebrow">A SIMPLE LITTLE PLAN</p><h2>{t.howTitle}</h2><p>One lovely outfit, a few easy steps.</p><span className="how-flower"><Flower2 size={74} strokeWidth={0.7} /></span></div><div className="steps-list">{t.steps.map((step, i) => <div className="step" key={step}><span className="step-number">0{i + 1}</span><p>{step}</p><span className="step-icon">{['♡', '↗', '✓', '✳'][i]}</span></div>)}</div></div></section>

    <section className="about-section section-wrap" id="about"><div className="about-art-wrap"><PlaceholderArt name="A celebration in colour" colors={['#8b263f', '#d6aa5f']} className="about-art" /><div className="about-seal">L<span>✳</span>C</div></div><div className="about-copy"><p className="eyebrow">A NOTE FROM NAVEGAON</p><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p><div className="about-location"><MapPin size={17} /><span>{t.location}</span></div><a href="/about" className="text-link">More about us <ArrowRight size={15} /></a></div></section>

    <section className="contact-band"><div className="section-wrap contact-band-inner"><div><p className="eyebrow">YOUR NEXT OCCASION STARTS HERE</p><h2>{t.contactTitle}</h2><p>{t.contactSub}</p></div><WhatsAppLink className="button button-ivory" message="Hello, I would like to enquire about lehenga rental." /></div></section>
  </main>
}
