const { createClient } = require("@supabase/supabase-js");

export const connectToSupabase = () => {
  const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_API_KEY
  );

  return supabase;
};
