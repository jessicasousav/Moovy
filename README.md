# 🎬 Moovy

> Ranqueie os seus filmes assistidos
[🔗 Acesse o projeto](https://moovy-lyart.vercel.app/)

## Sobre o projeto

O Moovy é uma aplicação web full stack projetada pela estudante [Jéssica de Sousa Vieira](https://linkedin.com/in/jessica-sousa-vieira) durante a faculdade de ADS.

Ele foi idealizado para o registro e a classificação de filmes assistidos. Cada usuário cria sua conta (com e-mail e senha ou com o Google) e passa a ter seus registros pessoais: pode dar notas em estrelas, escrever sua opinião, montar uma lista de filmes que quer assistir, ver as notas do IMDb e descobrir novos filmes por categorias, como em um serviço de streaming.

As telas foram projetadas no Figma e depois construídas em código, com versões para celular, tablet e desktop.

## Funcionalidades

- **Cadastro e login** com e-mail e senha ou com a conta Google.
- **Meus Filmes**, dividido em *Já assisti* e *Quero assistir*:
  - nota em estrelas direto no card;
  - opinião e anotações sobre cada filme;
  - ordenação por nome, nota, duração, ano de lançamento e data de adição;
  - ao mover um filme para *Já assisti*, é possível dar a nota na hora.
- **Descobrir**, com fileiras por categoria (Em alta, Comédia, Drama, Romance, Ação, Marvel, Infantil, LGBTQIA+ e outras), que se arrastam com o mouse ou o toque e têm setas de navegação.
- **Recomendações** baseadas nos filmes que você avaliou com 4 ou 5 estrelas.
- **Busca de filmes** com pôster, ano, duração e **nota do IMDb**.
- **Trailer** de cada filme, com link para buscar no YouTube quando não houver um disponível.
- **Conta**: atualizar nome e senha e excluir a conta.
- Menu lateral de navegação e confirmação antes de sair da conta.

## Tecnologias utilizadas

| Área | Tecnologia |
| --- | --- |
| Framework | [Next.js 14](https://nextjs.org/) (App Router) e React 18 |
| Autenticação | Firebase Authentication (e-mail/senha e Google) |
| Banco de dados | Cloud Firestore |
| Dados de filmes | API do [TMDB](https://www.themoviedb.org/) (busca, categorias, recomendações e trailers) |
| Notas do IMDb | API do [OMDb](https://www.omdbapi.com/) |
| Design | Figma |
| Estilo | CSS puro, com layout responsivo |

As chaves da TMDB e da OMDb ficam apenas no servidor, em um Route Handler do Next.js (`src/app/api/movies`), e não são enviadas ao navegador.

<!--
## Prévia no GitHub Pages

O workflow publica uma versão estática do app em `https://jessicasousav.github.io/Moovy/`. Essa prévia serve para testar as telas; a busca e os dados de filmes não funcionam porque o GitHub Pages não executa a API do Next.js.

Para ativar o deploy, em **Settings → Pages**, selecione **GitHub Actions** como origem. Para testar autenticação, cadastre os valores `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID` e `NEXT_PUBLIC_FIREBASE_APP_ID` como variáveis do repositório em **Settings → Secrets and variables → Actions → Variables** e adicione `jessicasousav.github.io` aos domínios autorizados do Firebase Authentication.
-->

## Como rodar o projeto

### Pré-requisitos

- Node.js 18.17 ou superior
- Um projeto no [Firebase](https://console.firebase.google.com/) com **Authentication** (provedores Google e E-mail/senha) e **Firestore** ativados
- Uma chave da [TMDB](https://www.themoviedb.org/settings/api) e uma da [OMDb](https://www.omdbapi.com/apikey.aspx)

<!--
### Passo a passo

1. Clone o repositório e instale as dependências:

   ```bash
   git clone https://github.com/jessicasousav/Moovy.git
   cd Moovy
   npm install
   ```

2. Copie o arquivo de exemplo e preencha com as suas chaves:

   ```bash
   cp .env.example .env.local
   ```

   | Variável | Onde encontrar |
   | --- | --- |
   | `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase → Configurações do projeto → Seus apps |
   | `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | idem |
   | `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | idem |
   | `NEXT_PUBLIC_FIREBASE_APP_ID` | idem |
   | `TMDB_API_KEY` | TMDB → Configurações → API (chave v3) |
   | `OMDB_API_KEY` | Enviada por e-mail pela OMDb |

   > O arquivo `.env.local` guarda suas chaves e **não deve ser enviado ao GitHub**. O `.gitignore` já o ignora.

3. No Firebase, abra **Firestore Database → Rules**, cole o conteúdo do arquivo [`firestore.rules`](./firestore.rules) e publique. Essas regras fazem cada usuário acessar apenas os próprios filmes.

4. Inicie o projeto:

   ```bash
   npm run dev
   ```

   Acesse http://localhost:3000.

### Outros comandos

```bash
npm run build   # gera a versão de produção
npm run start   # executa a versão de produção
```
-->


## Estrutura do projeto

```
src/
├── app/
│   ├── api/movies/     # Route Handler: TMDB e OMDb (chaves no servidor)
│   ├── descobrir/      # fileiras por categoria e recomendações
│   ├── filmes/         # Meus Filmes (Já assisti / Quero assistir)
│   ├── conta/          # dados da conta
│   ├── login/ e register/
│   └── page.jsx        # página inicial
├── components/         # Header, Sidebar, Carousel, cards, popups, trailer
├── context/            # contexto de autenticação (Firebase)
├── hooks/              # useMovies: leitura e gravação no Firestore
└── lib/                # firebase, cliente da API e lista de categorias
firestore.rules         # regras de segurança do Firestore
```

## Versões

- **`main`**: versão atual, em Next.js, com Firebase e integração com as APIs de filmes.
- **`v1`**: versão anterior do projeto, feita em HTML, CSS e JavaScript, mantida como histórico.

O link `https://jessicasousav.github.io/Moovy` corresponde à versão `v1`. A versão atual usa rotas de servidor e não funciona no GitHub Pages. Para publicá-la, use uma plataforma que rode Next.js, como a Vercel.


## Autora

**Jéssica de Sousa Vieira**
[linkedin.com/in/jessica-sousa-vieira](https://linkedin.com/in/jessica-sousa-vieira)
