import { supabase } from './supabase.js'

const settingKey = 'homepage_hero_image'

export async function getHomepageHeroImage() {
  if (!supabase) return null
  const { data, error } = await supabase.from('site_settings').select('setting_value').eq('setting_key', settingKey).maybeSingle()
  if (error || !data?.setting_value) return null
  const { data: publicData } = supabase.storage.from('product-images').getPublicUrl(data.setting_value)
  return { path: data.setting_value, src: publicData.publicUrl }
}

export async function saveHomepageHeroImage(file) {
  if (!supabase) throw new Error('Supabase is not configured.')
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) throw new Error('Choose a JPEG, PNG, or WebP bridal photograph.')
  if (file.size > 2 * 1024 * 1024) throw new Error('The photograph must be 2 MB or smaller.')
  const extension = file.type === 'image/png' ? 'png' : file.type === 'image/jpeg' ? 'jpg' : 'webp'
  const path = `site/homepage-hero-${crypto.randomUUID()}.${extension}`
  const { error: uploadError } = await supabase.storage.from('product-images').upload(path, file, { upsert: false, contentType: file.type, cacheControl: '3600' })
  if (uploadError) throw uploadError
  const { error: saveError } = await supabase.from('site_settings').upsert({ setting_key: settingKey, setting_value: path }, { onConflict: 'setting_key' })
  if (saveError) {
    await supabase.storage.from('product-images').remove([path])
    throw saveError
  }
  const { data } = supabase.storage.from('product-images').getPublicUrl(path)
  return { path, src: data.publicUrl }
}
