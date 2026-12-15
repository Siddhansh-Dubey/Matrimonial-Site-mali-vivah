-- ============================================================================
-- Mali Vivah · Official contact channels cleanup
--
-- WHAT IT DOES
--   The original whatsapp_config seed (20260919020000) stored a PLACEHOLDER
--   support number (919000000000) that was never a real business number, yet
--   it rendered as a public "chat on WhatsApp" link. Mali Vivah publishes no
--   personal/placeholder phone number: official contact is the business email
--   (mali.vivah2001@gmail.com) and the official Instagram/Facebook profiles.
--   This migration clears that placeholder so no wa.me/<number> link can be
--   built from it. An admin may still save a genuine OFFICIAL business
--   WhatsApp number or the Mali Vivah community invite link from
--   Admin -> WhatsApp; both remain supported by the app.
--
-- HOW TO APPLY: Supabase Dashboard -> SQL Editor -> paste -> Run.
-- Safe to re-run: only rows still holding the placeholder are touched, and
-- a community_link an admin has set is never overwritten.
-- ============================================================================

UPDATE public.whatsapp_config
SET support_number = NULL,
    support_link   = NULL
WHERE support_number = '919000000000'
   OR support_link = 'https://wa.me/919000000000';
