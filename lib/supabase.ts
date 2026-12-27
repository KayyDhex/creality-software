import { createClient } from '@supabase/supabase-js'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

/** null cuando faltan las variables, para que la página de inicio no dependa de la base del blog. */
export const supabase = url && key ? createClient(url, key) : null
