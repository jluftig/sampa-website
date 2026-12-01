-- Lock the import-claim functions. Paste into the Supabase SQL editor. Idempotent.
--
-- claim_member_import(uuid, text) is SECURITY DEFINER and writes the profile id
-- it is given, including membership columns when the import row has activate.
-- PostgreSQL grants EXECUTE to PUBLIC on a new function. This database also
-- grants EXECUTE to anon and authenticated, so PostgREST exposes the call.
--
-- Revoke those three. Grant EXECUTE on claim_member_import to service_role.
-- handle_new_user() is the signup trigger. Revoke client EXECUTE. The trigger
-- still fires, and the SQL editor (postgres) can still run the claim.
-- Function bodies stay as they are. search_path stays public.

revoke execute on function public.claim_member_import(uuid, text) from public;
revoke execute on function public.claim_member_import(uuid, text) from anon;
revoke execute on function public.claim_member_import(uuid, text) from authenticated;
grant execute on function public.claim_member_import(uuid, text) to service_role;

revoke execute on function public.handle_new_user() from public;
revoke execute on function public.handle_new_user() from anon;
revoke execute on function public.handle_new_user() from authenticated;
