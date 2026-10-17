-- Rode no Supabase: SQL Editor > New query > cole tudo > Run.
-- Tabela de usuarios do painel da Vantech.

create extension if not exists pgcrypto;

create table if not exists public.painel_usuarios (
  id            uuid primary key default gen_random_uuid(),
  usuario       text not null unique
                check (usuario = lower(usuario) and usuario ~ '^[a-z0-9._-]{3,40}$'),
  nome          text,
  senha_hash    text not null,                       -- scrypt, nunca a senha em texto
  papel         text not null default 'atendente'
                check (papel in ('admin', 'atendente')),
  ativo         boolean not null default true,
  tentativas    int not null default 0,              -- erros seguidos de senha
  bloqueado_ate timestamptz,                         -- bloqueio temporario
  ultimo_login  timestamptz,
  criado_em     timestamptz not null default now()
);

-- Seguranca: ninguem acessa pela chave publica (anon). So o servidor do site,
-- com a chave secreta (service_role), que ignora o RLS.
alter table public.painel_usuarios enable row level security;
revoke all on public.painel_usuarios from anon, authenticated;
-- (sem nenhuma policy de proposito)
