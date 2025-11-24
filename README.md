# MiniProj2-Front — ANIMALEC (Frontend)

![Vue](https://img.shields.io/badge/Vue-3.5-brightgreen?logo=vue.js) ![Vite](https://img.shields.io/badge/Vite-5.4-purple?logo=vite) ![Status](https://img.shields.io/badge/Status-Dev%20Server%20on%208081-blue) ![Language](https://img.shields.io/badge/Language-JavaScript-yellow)

Interface do projeto ANIMALEC baseada no livro “Desenvolvimento Avançado para a Web”. Liga-se à API local e permite autenticação, listagem de animais, e gestão de Experts e Sponsors sem dados hardcoded.

## Requisitos
- Node.js ≥ 18
- API do backend a correr em `http://localhost:8080`

## Instalação e Execução
```bash
npm install
npm run dev
```
- Aceda a `http://localhost:8081/`

## Páginas
- Login: autenticação de utilizador (admin/admin inicial)
- Animais: listagem a partir da API (`/animals`)
- Experts: listagem e criação (`/experts`)
- Sponsors: listagem e criação (`/sponsors`)
- Registo: criação de novos utilizadores (`/register`)

## Configuração da API
- `src/api/config.js`
```js
export const API_URL = "http://localhost:8080"
```

## Fluxos suportados
- Login (POST `/auth`) e Armazenamento do token (`localStorage`)
- Alternativamente, a API suporta Basic Auth em `GET /auth` (para testes no Postman)
- Operações autenticadas usam `Authorization: Bearer <token>`

## Endpoints (referência do backend)
- `GET /auth` (Basic): devolve token e utilizador
- `POST /auth`: body `{ username, password }`, devolve token e utilizador
- `POST /register`: cria utilizador
- `GET /animals`: lista animais
- `GET /experts`, `POST /experts`: lista/cria experts
- `GET /sponsors`, `POST /sponsors`: lista/cria sponsors

## Exemplos (Livro/Animalec)
- Login no Postman (body JSON):
```json
{ "username": "admin", "password": "admin" }
```
- Basic Auth (GET): usar `Authorization: Basic <base64(username:password)>`
- Listar animais com token:
```
GET /animals
Authorization: Bearer <token>
```

## Stack
- Vue 3 + Vue Router
- Vite
- Fetch API para requests JSON

---
![Modern](https://img.shields.io/badge/Design-Modern-ff69b4) ![No%20Hardcode](https://img.shields.io/badge/Data-No%20Hardcode-success)
