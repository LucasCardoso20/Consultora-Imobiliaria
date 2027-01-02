# Site da Marilda Souza

Site em React, com um painel próprio em `/painel` para imóveis, fotos e depoimentos.
Tudo fica no Netlify: o site, o login e os dados. Não usa Sanity.

## Ver no computador

Precisa do Node 22.12 ou mais novo.

    npm install
    npm run dev

O site abre com um cadastro local, separado do site publicado. O login do painel só funciona no Netlify.

## Publicar

Cada envio para a branch `main` publica o site no Netlify automaticamente. As mudanças feitas pelo painel não precisam disso.

Para publicar sem o GitHub, nesta pasta: `npx netlify-cli login`, `npx netlify-cli link` e `npx netlify-cli deploy --build --prod`.
Arrastar a pasta `dist` para o Netlify não basta, porque o painel precisa das funções em `netlify/functions`.

## Ativar o login (uma vez só)

No Netlify, dentro do projeto, com o site novo já publicado:

1. Abra Identity e ative.
2. Em Identity > Registration, escolha "Invite only".
3. Em Identity > Users, convide o e-mail da Marilda.
4. Ela abre o link do e-mail e cria a própria senha.

Só `marildasouzacorretora@gmail.com` entra no painel. Para mudar ou incluir alguém, crie no Netlify a variável
`PAINEL_EMAILS` com os e-mails separados por vírgula, publique de novo e convide a pessoa.

## Usar o painel

- Endereço: o do site, seguido de `/painel`. Nenhuma página do site aponta para ele.
- Ao salvar, o site já mostra a mudança. Não precisa publicar de novo.
- "Tem mais de uma opção" cadastra tamanhos e preços diferentes no mesmo imóvel, como studio de 20 m² e 2 quartos de 30 m².
- "Novo terreno" pede só o que vale para terreno, sem quartos, banheiros e vagas.
- "Mostrar no site" desmarcado guarda o imóvel sem exibir.
- Um depoimento só aparece com a autorização do cliente marcada.
- As estrelas do depoimento são opcionais. Use só a nota que o cliente deu.
- As fotos são reduzidas no aparelho antes do envio.

## Corrigir outras informações

- WhatsApp, e-mail, Instagram, CRECI, serviços, etapas e horários de visita: `src/content/site.js`
- Cores e fontes: `src/theme.js`
