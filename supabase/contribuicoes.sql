-- ATENÇÃO: Arquivo de migração registrado para revisão.
-- NÃO aplicar no Supabase antes da aprovação explícita do relatório piloto por Alexia e Muse.

create table public.contribuicoes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  tipo text not null check (tipo in ('materia','conhecimento','sugestao','reclamacao')),
  titulo text not null check (char_length(trim(titulo)) between 3 and 120),
  texto text not null check (char_length(trim(texto)) between 10 and 4000),
  fonte_url text check (fonte_url is null or (fonte_url like 'https://%' and char_length(fonte_url) <= 500)),
  nome_exibicao text check (nome_exibicao is null or char_length(trim(nome_exibicao)) between 1 and 60),
  email_contato text check (email_contato is null or (char_length(email_contato) <= 254 and email_contato like '%_@_%._%')),
  pode_publicar boolean not null default false,
  anonimo boolean not null default false,
  pagina_origem text not null default '/contribuir/',
  status text not null default 'pendente'
    check (status in ('pendente','lida','vira-pauta','aprovada-mural','arquivada')),
  check (tipo <> 'reclamacao' or pode_publicar = false),
  check (anonimo = false or nome_exibicao is null)
);

alter table public.contribuicoes enable row level security;

create policy "Allow public insert only"
  on public.contribuicoes
  for insert
  to anon, authenticated
  with check (
    status = 'pendente'
    and created_at > now() - interval '5 minutes'
    and created_at < now() + interval '5 minutes'
  );

create index contribuicoes_status_created_idx
  on public.contribuicoes (status, created_at desc);
create index contribuicoes_tipo_created_idx
  on public.contribuicoes (tipo, created_at desc);
