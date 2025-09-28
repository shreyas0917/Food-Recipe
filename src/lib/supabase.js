import { createClient } from '@supabase/supabase-js';

// Fallback values in case environment variables are not loaded
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || 'https://whovzwlhggzieelvjnec.supabase.co';
const supabaseKey = process.env.REACT_APP_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indob3Z6d2xoZ2d6aWVlbHZqbmVjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE3OTU0MzEsImV4cCI6MjA2NzM3MTQzMX0.RJDvJaXNjeSYnF3FQg5artNbcmWGl_GayhqR8yA5AH4';


export const supabase = createClient(supabaseUrl, supabaseKey);
