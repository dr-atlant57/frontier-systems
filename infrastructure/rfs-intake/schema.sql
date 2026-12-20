-- RFS restricted intake. No application or anonymous role can read or write the table/RPC directly.
create table public.rfs_inquiries (
  request_id uuid primary key,
  received_at timestamptz not null default now(),
  payload jsonb not null,
  source_section text generated always as (payload->>'source_section') stored,
  language text generated always as (payload->>'language') stored,
  status text not null default 'new' check (status in ('new','in_review','contacted','closed','qa')),
  mail_status text not null default 'unverified' check (mail_status in ('unverified','received','not_found')),
  review_after timestamptz not null default (now()+interval '180 days'),
  reviewed_at timestamptz,
  constraint rfs_payload_object check (jsonb_typeof(payload)='object' and octet_length(payload::text)<=32768),
  constraint rfs_payload_source check (source_section is not null and source_section in ('contact','enterprise-ai','ideas')),
  constraint rfs_payload_consent check (payload->>'consent_version' is not null and payload->>'consent_version'='rfs-intake-2026-12-21-v1')
);
alter table public.rfs_inquiries enable row level security;
revoke all on table public.rfs_inquiries from public, anon, authenticated;
grant select, insert, update on table public.rfs_inquiries to service_role;
create index rfs_inquiries_received_idx on public.rfs_inquiries(received_at desc);
create index rfs_inquiries_contact_rate_idx on public.rfs_inquiries(lower(payload->>'reply_contact'),received_at desc);
create index rfs_inquiries_status_idx on public.rfs_inquiries(status,received_at desc);
create function public.rfs_register_inquiry(p_id uuid, p_payload jsonb)
returns text
language plpgsql
security invoker
set search_path = pg_catalog, public
as $$
declare existing jsonb; contact_key text;
begin
  if p_id is null or p_payload is null or jsonb_typeof(p_payload)<>'object'
     or octet_length(p_payload::text)>32768
     or coalesce(p_payload->>'consent_version','')<>'rfs-intake-2026-12-21-v1'
     or coalesce(p_payload->>'source_section','') not in ('contact','enterprise-ai','ideas')
     or length(coalesce(p_payload->>'person','')) not between 1 and 120
     or length(coalesce(p_payload->>'reply_contact','')) not between 1 and 160
     or length(coalesce(p_payload->>'message','')) not between 1 and 10000 then
    return 'invalid';
  end if;
  -- serialize limit checks and registration; an existing same-id request is acknowledged without another insert.
  perform pg_advisory_xact_lock(15122026);
  select payload into existing from public.rfs_inquiries where request_id=p_id;
  if found then
    if existing=p_payload then return 'registered'; else return 'conflict'; end if;
  end if;
  contact_key:=lower(btrim(p_payload->>'reply_contact'));
  if (select count(*) from public.rfs_inquiries where received_at>=now()-interval '1 day')>=300
     or (select count(*) from public.rfs_inquiries where lower(payload->>'reply_contact')=contact_key and received_at>=now()-interval '1 hour')>=8 then
    return 'rate_limited';
  end if;
  insert into public.rfs_inquiries(request_id,payload) values(p_id,p_payload);
  return 'registered';
end;
$$;
revoke all on function public.rfs_register_inquiry(uuid,jsonb) from public, anon, authenticated;
grant execute on function public.rfs_register_inquiry(uuid,jsonb) to service_role;
