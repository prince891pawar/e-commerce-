import { getProducts as getDemoProducts } from '../data/products.js'
import { supabase } from './supabase.js'

const demoMode = import.meta.env.DEV && import.meta.env.VITE_DEMO_MODE === 'true'

export class ProductRepositoryError extends Error {
  constructor(message, code = 'PRODUCT_REPOSITORY_ERROR') {
    super(message)
    this.name = 'ProductRepositoryError'
    this.code = code
  }
}

function publicImage(path, name, index) {
  const { data } = supabase.storage.from('product-images').getPublicUrl(path)
  return { id: path, src: data.publicUrl, alt: `${name} — product image ${index + 1}` }
}

export function mapDatabaseProduct(row) {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category,
    rentalPrice: Number(row.rental_price),
    size: row.size,
    color: row.color,
    fabric: row.fabric,
    description: { en: row.description, hi: row.description },
    images: (row.images || []).map((path, index) => publicImage(path, row.name, index)),
    isAvailable: row.is_available,
    isFeatured: row.is_featured,
    isActive: row.is_active,
    isDemo: false,
  }
}

export async function fetchPublicProducts() {
  if (!supabase) {
    if (demoMode) return getDemoProducts().filter((product) => product.isActive !== false)
    throw new ProductRepositoryError('Add Supabase project settings or enable development demo mode to show the catalog.', 'CONFIG_MISSING')
  }
  const { data, error } = await supabase.from('products').select('*').eq('is_active', true).order('is_featured', { ascending: false }).order('name', { ascending: true })
  if (error) throw new ProductRepositoryError(error.message, error.code)
  return (data || []).map(mapDatabaseProduct)
}

export async function fetchPublicProductBySlug(slug) {
  const products = await fetchPublicProducts()
  return products.find((product) => product.slug === slug) || null
}

export async function fetchAdminProducts() {
  if (!supabase) throw new ProductRepositoryError('Supabase is not configured. Add VITE_SUPABASE_URL and a public key to the local .env file.', 'CONFIG_MISSING')
  const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false })
  if (error) throw new ProductRepositoryError(error.message, error.code)
  return (data || []).map(mapDatabaseProduct)
}

export function isDevelopmentDemoMode() {
  return demoMode
}
