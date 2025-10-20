import { createClient } from "@supabase/supabase-js";
import { supabaseAnonKey, supabaseUrl } from "../utils/env";

export const supabase = createClient(supabaseUrl!, supabaseAnonKey!);
