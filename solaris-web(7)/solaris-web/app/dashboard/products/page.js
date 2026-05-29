export const dynamic = 'force-dynamic'
import { createClient } from '@/lib/supabase-server'
import ProductsClient from './ProductsClient'

export default async function ProductsPage() {
  const supabase = await createClient()
  const { data: products } = await supabase
    .from('products')
    .select('id,name,description,price_7day,price_31day,price_lifetime')
    .eq('active', true)
    .order('id')

  return <ProductsClient products={products || []} />
}
