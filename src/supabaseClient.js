import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://yqxnvrdrshelebevqrui.supabase.co'
const supabaseAnonKey = 'sb_publishable_RMPgPEyEac_YwDP1Id5g9w_pNSrb_aN'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)