import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import { Archive, ArrowLeft, ExternalLink, ImagePlus, LoaderCircle, PackagePlus, RotateCcw, ShieldCheck } from 'lucide-react'
import { demoCategories } from '../data/products.js'
import { useAdminAuth } from '../contexts/AdminAuthContext.jsx'
import { fetchAdminProducts } from '../lib/productRepository.js'
import { makeUniqueSlug, saveAdminProduct, setProductActive } from '../lib/adminProducts.js'
import { supabase } from '../lib/supabase.js'
import { formatRentalPrice } from '../lib/productMessages.js'
import PlaceholderArt from '../components/PlaceholderArt.jsx'
import { AdminLayout, ConfigurationMessage } from '../components/AdminRoute.jsx'

export function AdminLoginPage({ t }) {
  const { user, isAdmin, loading, authorizationError, supabaseConfigured } = useAdminAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  if (!supabaseConfigured) return <ConfigurationMessage t={t} />
  if (loading) return <main className="admin-message"><LoaderCircle className="spin" size={25} /><p>{t.admin.checkingAccess}</p></main>
  if (user && isAdmin) return <Navigate to="/admin/dashboard" replace />
  if (user && authorizationError) return <main className="admin-message"><h1>{t.admin.accessCheckFailed}</h1><p>{t.admin.accessCheckHint}</p></main>
  if (user) return <main className="admin-message"><ShieldCheck size={28} /><h1>{t.admin.notAuthorized}</h1><p>{t.admin.notAuthorizedHint}</p><Link className="button button-outline" to="/">{t.backHome}</Link></main>

  const submit = async (event) => {
    event.preventDefault(); setBusy(true); setError('')
    const { error: loginError } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
    if (loginError) setError(t.admin.loginError)
    setBusy(false)
  }
  return <main className="admin-login-page"><form className="admin-login-card" onSubmit={submit}><Link className="admin-brand" to="/">Lahanga <em>Admin</em></Link><p className="eyebrow">{t.admin.ownerAccess}</p><h1>{t.admin.loginTitle}</h1><p className="admin-form-note">{t.admin.loginIntro}</p><label>{t.admin.email}<input type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required /></label><label>{t.admin.password}<input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-maroon" disabled={busy}>{busy ? t.admin.signingIn : t.admin.signIn}</button><Link className="text-link" to="/">{t.backHome}</Link></form></main>
}

function useAdminProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [refresh, setRefresh] = useState(0)
  useEffect(() => {
    let active = true
    setLoading(true); setError('')
    fetchAdminProducts().then((rows) => { if (active) setProducts(rows) }).catch((reason) => { if (active) { setProducts([]); setError(reason.message) } }).finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [refresh])
  return { products, loading, error, reload: () => setRefresh((value) => value + 1) }
}

export function AdminDashboardPage({ t, lang, setLang }) {
  const { products, loading, error } = useAdminProducts()
  const active = products.filter((product) => product.isActive)
  const cards = [
    [t.admin.totalActive, active.length], [t.admin.available, active.filter((product) => product.isAvailable).length],
    [t.admin.currentlyRented, active.filter((product) => !product.isAvailable).length], [t.admin.featured, active.filter((product) => product.isFeatured).length],
  ]
  return <AdminLayout t={t} lang={lang} setLang={setLang}><header className="admin-page-heading"><div><p className="eyebrow">{t.admin.dashboard}</p><h1>{t.admin.welcome}</h1><p>{t.admin.dashboardIntro}</p></div><Link className="button button-maroon" to="/admin/products/new"><PackagePlus size={17} />{t.admin.addProduct}</Link></header>{error && <p className="admin-alert" role="alert">{t.admin.dataError} {error}</p>}<section className="admin-summary-grid">{cards.map(([label, value]) => <article className="admin-summary-card" key={label}><p>{label}</p><strong>{loading ? '—' : value}</strong></article>)}</section><section className="admin-dashboard-actions"><Link className="admin-action-card" to="/admin/products"><span><PackagePlus /></span><strong>{t.admin.manageCollection}</strong><small>{t.admin.manageIntro}</small></Link><Link className="admin-action-card" to="/admin/products/new"><span><ImagePlus /></span><strong>{t.admin.addProduct}</strong><small>{t.admin.addIntro}</small></Link><Link className="admin-action-card" to="/"><span><ExternalLink /></span><strong>{t.admin.viewSite}</strong><small>{t.admin.viewSiteIntro}</small></Link></section></AdminLayout>
}

export function AdminProductsPage({ t, lang, setLang }) {
  const location = useLocation()
  const { products, loading, error, reload } = useAdminProducts()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [actionError, setActionError] = useState('')
  const shown = useMemo(() => products.filter((product) => (!category || product.category === category) && `${product.name} ${product.slug}`.toLowerCase().includes(query.trim().toLowerCase())), [products, category, query])
  const archive = async (product) => {
    const nextActive = !product.isActive
    if (!nextActive && !window.confirm(t.admin.confirmArchive)) return
    setActionError('')
    try { await setProductActive(product.id, nextActive); reload() } catch (reason) { setActionError(reason.message) }
  }
  return <AdminLayout t={t} lang={lang} setLang={setLang}><header className="admin-page-heading"><div><p className="eyebrow">{t.admin.manageCollection}</p><h1>{t.admin.productsTitle}</h1><p>{t.admin.productsIntro}</p></div><Link className="button button-maroon" to="/admin/products/new"><PackagePlus size={17} />{t.admin.addProduct}</Link></header>{location.state?.notice && <p className="form-success" role="status">{location.state.notice}</p>}<div className="admin-product-filters"><label>{t.admin.search}<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.admin.searchProducts} /></label><label>{t.collection.category}<select value={category} onChange={(event) => setCategory(event.target.value)}><option value="">{t.collection.allCategories}</option>{demoCategories.map((item) => <option key={item} value={item}>{t.categoryNames[item]}</option>)}</select></label></div>{(error || actionError) && <p className="admin-alert" role="alert">{t.admin.dataError} {actionError || error}</p>}{loading ? <AdminLoading t={t} /> : shown.length ? <div className="admin-product-list">{shown.map((product) => <article className={`admin-product-row ${product.isActive ? '' : 'is-archived'}`} key={product.id}><div className="admin-product-thumb">{product.images[0]?.src ? <img src={product.images[0].src} alt="" loading="lazy" /> : <PlaceholderArt name={product.name} colors={product.images[0]?.colors} />}</div><div className="admin-product-main"><div className="admin-product-title"><h2>{product.name}</h2>{!product.isActive && <span className="archived-pill">{t.admin.archived}</span>}</div><p>{t.categoryNames[product.category]} · {formatRentalPrice(product.rentalPrice)} · {t.product.size}: {product.size}</p><div className="admin-product-tags"><span className={product.isAvailable ? 'available-tag' : 'rented-tag'}>{product.isAvailable ? t.product.available : t.product.rented}</span>{product.isFeatured && <span>{t.admin.featured}</span>}</div></div><div className="admin-row-actions"><Link className="button button-outline" to={`/admin/products/${product.id}/edit`}>{t.admin.edit}</Link><button className="button button-subtle" onClick={() => archive(product)}>{product.isActive ? <><Archive size={15} />{t.admin.archive}</> : <><RotateCcw size={15} />{t.admin.restore}</>}</button></div></article>)}</div> : <div className="admin-empty"><h2>{t.admin.noProducts}</h2><p>{t.admin.noProductsHint}</p><Link className="button button-outline" to="/admin/products/new">{t.admin.addProduct}</Link></div>}</AdminLayout>
}

const emptyValues = { name: '', category: demoCategories[0], rentalPrice: '', size: '', color: '', fabric: '', description: '', isAvailable: true, isFeatured: false, isActive: true }

export function AdminProductFormPage({ t, lang, setLang, edit = false }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [values, setValues] = useState(emptyValues)
  const [existingImages, setExistingImages] = useState([])
  const [files, setFiles] = useState([])
  const [previews, setPreviews] = useState([])
  const [loadingProduct, setLoadingProduct] = useState(edit)
  const [busy, setBusy] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    const nextPreviews = files.map((file) => URL.createObjectURL(file))
    setPreviews(nextPreviews)
    return () => nextPreviews.forEach((url) => URL.revokeObjectURL(url))
  }, [files])

  useEffect(() => {
    if (!edit) return undefined
    let active = true
    fetchAdminProducts().then((rows) => {
      const found = rows.find((item) => item.id === id)
      if (!active) return
      if (!found) { setError(t.admin.productMissing); return }
      setProduct(found)
      setValues({ name: found.name, category: found.category, rentalPrice: String(found.rentalPrice), size: found.size, color: found.color, fabric: found.fabric, description: found.description.en, isAvailable: found.isAvailable, isFeatured: found.isFeatured, isActive: found.isActive })
      setExistingImages(found.images)
    }).catch((reason) => { if (active) setError(reason.message) }).finally(() => { if (active) setLoadingProduct(false) })
    return () => { active = false }
  }, [edit, id, t.admin.productMissing])

  const change = (key) => (event) => setValues((current) => ({ ...current, [key]: event.target.type === 'checkbox' ? event.target.checked : event.target.value }))
  const selectFiles = (event) => {
    const selected = Array.from(event.target.files || [])
    event.target.value = ''
    if (selected.some((file) => !['image/jpeg', 'image/png', 'image/webp'].includes(file.type))) { setError(t.admin.imageTypeError); return }
    if (existingImages.length + files.length + selected.length > 5) { setError(t.admin.imageCountError); return }
    setError(''); setFiles((current) => [...current, ...selected])
  }
  const submit = async (event) => {
    event.preventDefault(); setError(''); setSuccess('')
    if (existingImages.length + files.length > 5) { setError(t.admin.imageCountError); return }
    setBusy(true)
    const productId = product?.id || crypto.randomUUID()
    const slug = product?.slug || makeUniqueSlug(values.name)
    try {
      await saveAdminProduct({ values, imageFiles: files, existingImagePaths: existingImages.map((image) => image.id), id: productId, slug, isUpdate: Boolean(product), onProgress: setUploadProgress })
      setSuccess(t.admin.saved)
      navigate('/admin/products', { state: { notice: t.admin.saved } })
    } catch (reason) { setError(reason.message || t.admin.saveFailed) } finally { setBusy(false); setUploadProgress(null) }
  }
  const toggleActive = async () => {
    const nextActive = !product.isActive
    if (!nextActive && !window.confirm(t.admin.confirmArchive)) return
    setBusy(true)
    try { await setProductActive(product.id, nextActive); navigate('/admin/products') } catch (reason) { setError(reason.message) } finally { setBusy(false) }
  }
  if (loadingProduct) return <AdminLayout t={t} lang={lang} setLang={setLang}><AdminLoading t={t} /></AdminLayout>
  if (edit && !product) return <AdminLayout t={t} lang={lang} setLang={setLang}><section className="admin-empty"><h1>{t.admin.productMissing}</h1><p>{error}</p><Link className="button button-outline" to="/admin/products">{t.admin.backToProducts}</Link></section></AdminLayout>
  return <AdminLayout t={t} lang={lang} setLang={setLang}><header className="admin-page-heading"><div><Link className="text-link" to="/admin/products"><ArrowLeft size={16} />{t.admin.backToProducts}</Link><p className="eyebrow">{edit ? t.admin.edit : t.admin.addProduct}</p><h1>{edit ? t.admin.editTitle : t.admin.newTitle}</h1><p>{t.admin.demoNotice}</p></div>{edit && <button className="button button-subtle" type="button" onClick={toggleActive} disabled={busy}>{product.isActive ? <><Archive size={15} />{t.admin.archive}</> : <><RotateCcw size={15} />{t.admin.restore}</>}</button>}</header>
    <form className="admin-product-form" onSubmit={submit}><div className="admin-form-grid">
      <label>{t.admin.productName}<input value={values.name} onChange={change('name')} required maxLength={120} /></label>
      <label>{t.collection.category}<select value={values.category} onChange={change('category')} required>{demoCategories.map((item) => <option key={item} value={item}>{t.categoryNames[item]}</option>)}</select></label>
      <label>{t.admin.rentalPrice}<input type="number" min="0" step="1" value={values.rentalPrice} onChange={change('rentalPrice')} required /></label>
      <label>{t.product.size}<input value={values.size} onChange={change('size')} required maxLength={60} /></label>
      <label>{t.product.color}<input value={values.color} onChange={change('color')} required maxLength={80} /></label>
      <label>{t.product.fabric}<input value={values.fabric} onChange={change('fabric')} required maxLength={80} /></label>
      <label className="admin-form-wide">{t.admin.description}<textarea rows="5" value={values.description} onChange={change('description')} required maxLength={1500} /></label>
      <fieldset className="admin-form-wide"><legend>{t.admin.productPhotos}</legend><p>{t.admin.photoHint}</p><label className="file-pick"><ImagePlus size={18} />{t.admin.chooseImages}<input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={selectFiles} disabled={existingImages.length + files.length >= 5 || busy} /></label><div className="admin-image-previews">{existingImages.map((image) => <figure key={image.id}><img src={image.src} alt={image.alt} /><button type="button" onClick={() => setExistingImages((current) => current.filter((item) => item.id !== image.id))} aria-label={`${t.admin.removeImage}: ${image.alt}`}>×</button><figcaption>{t.admin.savedImage}</figcaption></figure>)}{previews.map((src, index) => <figure key={`${files[index].name}-${index}`}><img src={src} alt={`${t.admin.imagePreview} ${index + 1}`} /><button type="button" onClick={() => setFiles((current) => current.filter((_, itemIndex) => itemIndex !== index))} aria-label={`${t.admin.removeImage} ${index + 1}`}>×</button><figcaption>{t.admin.imagePreview}</figcaption></figure>)}</div></fieldset>
      <label className="admin-check"><input type="checkbox" checked={values.isAvailable} onChange={change('isAvailable')} />{t.admin.available}</label>
      <label className="admin-check"><input type="checkbox" checked={values.isFeatured} onChange={change('isFeatured')} />{t.admin.featured}</label>
    </div>{error && <p className="form-error" role="alert">{error}</p>}{success && <p className="form-success" role="status">{success}</p>}{uploadProgress && <p className="upload-progress" role="status">{t.admin.uploading} {uploadProgress.current}/{uploadProgress.total}</p>}<div className="admin-form-actions"><button className="button button-maroon" type="submit" disabled={busy}>{busy ? t.admin.saving : edit ? t.admin.saveChanges : t.admin.createProduct}</button><Link className="button button-outline" to="/admin/products">{t.admin.cancel}</Link></div></form>
  </AdminLayout>
}

function AdminLoading({ t }) { return <div className="admin-loading"><LoaderCircle className="spin" size={24} /><span>{t.admin.loading}</span></div> }
