eBayan – Barangay Reports and Records Management System

React + Tailwind + Supabase (migrated from Firebase).

Create a Supabase project and run supabase/schema.sql in the SQL editor.
For an existing database, run supabase/archive-migration.sql in the SQL editor to add archive support, then reload the app.
Authentication > Providers: enable Google (add your Google OAuth client ID/secret). Under URL Configuration, add your site URL (e.g. http://localhost:3000) as Site URL and Redirect URL.
For Vercel: set the Supabase Site URL to `https://ebayan-eight.vercel.app` and add `https://ebayan-eight.vercel.app/**` under Additional Redirect URLs. Also add the Supabase callback URL `https://saxqwarucbplprqkeydr.supabase.co/auth/v1/callback` to the Google OAuth authorized redirect URIs.
cp .env.example .env and fill in the project URL and anon key (Project Settings > API).
npm install && npm run dev (opens on port 3000)

The first Google account to sign in becomes the active Barangay Secretary / administrator. Accounts that sign in later appear in Access Control as Suspended until an administrator activates them.