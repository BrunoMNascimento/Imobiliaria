# Bruno Nascimento Corretor de Imóveis

Site estático inicial para publicação no GitHub Pages.

## Como testar
Abra `index.html` no navegador. O site usa HTML, CSS e JavaScript sem instalação.

## Como cadastrar imóveis
Edite `properties.js`. Cada objeto dentro da lista `properties` representa um imóvel.
- `title`: título
- `type`: Casa, Apartamento, Terreno ou Comercial
- `city`, `state`, `neighborhood`: localização
- `price`: preço em número (ex.: 350000)
- `area`, `bedrooms`, `bathrooms`, `parking`: características
- `description`: descrição
- `image`: caminho da foto, ex.: `images/casa-frente.jpg`

Crie a pasta `images` e envie as fotos para ela. Depois informe o caminho em `image`.
As fotos precisam ser suas ou ter autorização de uso.

## Dados do corretor
No final de `properties.js`, preencha:
- `whatsapp`: código do país + DDD + número, somente números. Ex.: `5511999999999`
- `creci`: seu registro profissional.

## Publicar no GitHub Pages
1. Crie um repositório público no GitHub, por exemplo `bruno-nascimento-imoveis`.
2. Envie os arquivos e pastas deste projeto para a raiz do repositório.
3. Abra Settings > Pages.
4. Em Build and deployment, selecione Deploy from a branch.
5. Escolha a branch `main` e a pasta `/ (root)`, depois Save.
6. Aguarde a publicação e abra o endereço indicado pelo GitHub Pages.

## Importante antes de divulgar
- Substitua os três imóveis demonstrativos por anúncios reais e autorizados.
- Preencha WhatsApp e CRECI.
- Confira preço, endereço, metragem, situação documental e autorização do proprietário.
- Esta versão não tem painel administrativo nem banco de dados: os anúncios são editados no arquivo `properties.js` e as fotos são enviadas ao repositório.
- Não publique dados pessoais de proprietários ou moradores.
