-- LAPODSS | MIGRAÇÃO COMPLEMENTAR
-- Execute no Supabase SQL Editor após o SQL principal.
-- Adiciona o campo usado para a foto principal do produto.
alter table public.produtos
add column if not exists imagem_url text;

-- Permite ao administrador atualizar o campo de foto pelo painel.
-- A política de produtos já permite update para usuários admin.
