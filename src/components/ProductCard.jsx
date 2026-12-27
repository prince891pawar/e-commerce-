import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import PlaceholderArt from './PlaceholderArt.jsx'
import WhatsAppLink from './WhatsAppLink.jsx'
import { formatRentalPrice, productEnquiryMessage } from '../lib/productMessages.js'

export default function ProductCard({ product, t, lang = 'en' }) {
  const category = t.categoryNames[product.category] || product.category
  const availability = product.isDemo ? product.isAvailable ? t.collection.available : t.collection.rented : product.isAvailable ? t.product.available : t.product.rented
  return <article className="product-card">
    <Link className="product-art-link" to={`/collection/${product.slug}`} aria-label={`${t.view}: ${product.name}`}>
      <PlaceholderArt name={product.name} colors={product.images[0]?.colors} src={product.images[0]?.src} className="product-art" loading="lazy" />
      {product.isDemo && <span className="demo-badge">{t.collection.sample}</span>}
    </Link>
    <div className="product-info"><div><p className="eyebrow product-category">{category}</p><h3>{product.name}</h3></div><p className="product-price">{formatRentalPrice(product.rentalPrice)}{product.isDemo && <small>{lang === 'hi' ? ' / डेमो किराया' : ' / demo rental'}</small>}</p></div>
    <div className="product-meta"><span>{t.product.size}: {product.size}</span><span className={`availability ${product.isAvailable ? 'is-available' : 'is-rented'}`}><i />{availability}</span></div>
    <div className="product-actions"><Link className="text-link" to={`/collection/${product.slug}`}>{t.view}<ArrowUpRight size={15} /></Link><WhatsAppLink className="product-whatsapp" message={productEnquiryMessage(product, t)}>{t.product.whatsapp}</WhatsAppLink></div>
  </article>
}
