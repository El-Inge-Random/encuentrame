import { createClient } from '@/lib/supabase/server'
import Footer from './Footer'

export default async function FooterServer() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  return <Footer isLoggedIn={!!user} />
}
