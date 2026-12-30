# Como contribuir

O STEMatch quer aproximar mais mulheres de STEM (ciência, tecnologia, engenharia e matemática). Você pode ajudar mesmo sem programar.

## Até 9 de janeiro de 2027

O STEMatch participa do hackathon Tech Sisters como projeto individual. Até essa data, recebemos **sugestões e avisos de erro**, mas não código de outras pessoas. Depois dela, os pull requests ficam abertos.

## Sem programar

[Abra uma issue](https://github.com/helenavalanera/stematch/issues/new/choose) para:

- sugerir uma mulher, uma vaga, uma bolsa, um grupo, um evento ou uma palavra para o dicionário;
- avisar sobre um link quebrado, um prazo vencido ou uma informação errada;
- contar o que foi difícil de usar, principalmente no celular ou com leitor de tela;
- propor uma ideia.

As issues são públicas. Não escreva telefone, e-mail nem dados pessoais, seus ou de outra pessoa.

## Regras do conteúdo

- Toda informação tem fonte. O link precisa abrir e confirmar o que o texto diz. Sem fonte, não entra.
- Mulheres: só figuras públicas, com um link que confirme o trabalho. Só entram redes que ela ou uma fonte pública divulgam.
- Fotos: do Wikimedia Commons, com licença livre, autoria e link da página.
- Vagas, bolsas e cursos: link oficial e, quando houver, o último dia de inscrição.
- Salários e números: fonte, data e o que foi medido.
- Texto: português simples, frases curtas e sem estereótipos sobre mulheres. Explique cada termo técnico.
- Sem promessas: o quiz mostra afinidade. Não é teste vocacional nem mede talento.

O README mostra [em qual arquivo fica cada conteúdo](README.md#onde-editar-o-conteúdo).

## Com código

1. Para mudanças grandes, abra uma issue antes, para combinarmos o caminho.
2. Faça um fork e crie uma branch a partir da `main`.
3. Siga [Como rodar](README.md#como-rodar), no README.
4. Antes de enviar, rode:

```bash
npm test
npm run build
```

5. Se você mexeu em `supabase/`, rode também `npm run test:db`.
6. Abra o pull request e preencha o modelo.

Tudo o que entra na `main` vai direto para o site. Por isso, cada mudança é revisada antes.

### O que esperamos do código

- Simples e legível, no estilo dos arquivos vizinhos.
- Uma mudança por pull request.
- Dependência nova só quando for necessária, com o motivo no pull request.
- Telas que funcionam a partir de 320 px de largura, com teclado e com a opção de reduzir movimento.
- Nenhuma senha ou chave secreta. O arquivo `.env` nunca é enviado.

## Licença

Ao enviar código, você concorda em publicá-lo com a [licença MIT](LICENSE) do projeto.

## Resposta

Uma pessoa mantém o projeto. Lemos tudo, mas não prometemos prazo.

Ao participar, você concorda com o [código de conduta](CODE_OF_CONDUCT.md). Para falhas de segurança, siga a [política de segurança](SECURITY.md) e não abra uma issue.
