# Política de segurança

## Versão atendida

Corrigimos apenas a versão que está na `main`, a mesma que vai para o site.

## Como avisar sobre uma falha

**Não abra uma issue:** ela é pública e pode expor outras pessoas.

Envie um [relato privado](https://github.com/helenavalanera/stematch/security/advisories/new), com:

- o que acontece e quem pode ser afetada;
- os passos para repetir;
- a página ou o arquivo, se você souber.

Não inclua dados reais de outras pessoas. Se encontrou algum, pare o teste e conte apenas o tipo de dado.

## O que mais nos preocupa

- Ver o perfil de quem está oculta ou o LinkedIn antes de as duas pessoas aceitarem conversar.
- Ler, mudar ou apagar dados de outra conta.
- Descobrir o e-mail de alguém ou quem fez uma denúncia.
- Uma senha ou chave secreta no código ou no histórico.

A chave pública do Supabase (`VITE_SUPABASE_PUBLISHABLE_KEY`) aparece no site de propósito e não é uma falha. Quem protege os dados são as regras em `supabase/schema.sql`.

## Ao testar

Use só contas suas. Não derrube o site, não envie mensagens em massa e não acesse dados de outras pessoas.

## O que fazemos depois

Uma pessoa mantém o projeto, então não prometemos prazo. Relatos que expõem dados de pessoas vêm primeiro. Pedimos que você espere a correção antes de publicar a falha.
