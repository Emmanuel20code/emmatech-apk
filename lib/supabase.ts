import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://mylndscrkujjkamnpybi.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im15bG5kc2Nya3VqamthbW5weWJpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk3NDE0NjEsImV4cCI6MjA5NTMxNzQ2MX0.MMw8nAT_mvDgao3GJPXtovrmK8jmblmMmzZ3MFmNKOU';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
