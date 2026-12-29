# News Explorer — API

Back-end do projeto final da TripleTen. A API guarda os usuários e os artigos que cada pessoa salva no [News Explorer](https://naibalreira.github.io/news-explorer-frontend/).

**Endereço público da API:** https://news-explorer-api-nai.onrender.com

> O plano gratuito do Render "adormece" a API depois de um tempo sem uso. A primeira chamada pode levar cerca de 1 minuto; as seguintes são rápidas.

## Tecnologias

- Node.js + Express
- MongoDB Atlas + Mongoose
- Autenticação com JWT e senhas criptografadas com bcrypt
- Validação das requisições com celebrate/Joi e dos modelos com validator
- Logs em JSON (`request.log` e `error.log`) com winston e express-winston
- Segurança: helmet, CORS só para os sites permitidos e limite de requisições (express-rate-limit)
- Tratamento de erros centralizado
- ESLint (Airbnb) e EditorConfig

## Rotas

| Método | Rota | Autorização | O que faz |
| --- | --- | --- | --- |
| POST | `/signup` | não | Cria um usuário com `email`, `password` e `name` |
| POST | `/signin` | não | Confere e-mail e senha e devolve um JWT |
| GET | `/users/me` | sim | Devolve o e-mail e o nome do usuário logado |
| GET | `/articles` | sim | Lista os artigos salvos pelo usuário |
| POST | `/articles` | sim | Salva um artigo (`keyword`, `title`, `text`, `date`, `source`, `link`, `image`) |
| DELETE | `/articles/:articleId` | sim | Exclui um artigo salvo pelo próprio usuário |

As rotas protegidas esperam o cabeçalho `Authorization: Bearer <token>`. Um usuário não consegue excluir artigos de outra pessoa (resposta 403).

### Códigos de resposta

`200`, `201`, `400` (dados inválidos), `401` (sem autorização ou login incorreto), `403` (artigo de outro usuário), `404` (não encontrado), `409` (e-mail já cadastrado), `429` (muitas requisições) e `500` (erro no servidor).

## Como rodar no computador

```bash
npm install
npm run dev     # modo de desenvolvimento, com recarregamento automático
npm run start   # modo de produção
npm run lint
```

Em desenvolvimento a API funciona sem arquivo `.env`: usa `mongodb://localhost:27017/newsexplorer` e uma chave JWT de teste. Em produção, as variáveis ficam só no servidor:

```
NODE_ENV=production
JWT_SECRET=<chave secreta>
MONGO_URL=<endereço do MongoDB Atlas>
```

## Publicação

A API roda no plano gratuito do [Render](https://render.com) (arquivo `render.yaml`), com HTTPS automático, e o banco de dados fica no plano gratuito do MongoDB Atlas.

## Autora

Naiara Sousa Soares · [GitHub](https://github.com/Naibalreira)
