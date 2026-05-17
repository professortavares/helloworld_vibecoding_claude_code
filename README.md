# 🐛 Catch the Bugs - Mini Jogo Web Full-Stack

Um jogo web divertido e interativo onde você clica em bugs para ganhar pontos! O projeto é totalmente dockerizado e roda com um único comando.

## 🎮 Como Jogar

1. **Digite seu nome** na tela inicial
2. **Comece a partida** (você tem 30 segundos)
3. **Clique nos bugs** 🐛 que aparecem aleatoriamente
4. **Ganhe pontos** (1 ponto por bug clicado)
5. **Veja seu score** no leaderboard global

## 🚀 Como Rodar

### Pré-requisitos

- **Docker** e **Docker Compose** instalados
- Nenhuma outra dependência necessária!

### Iniciando o Projeto

```bash
docker compose up --build
```

Isso vai:
1. ✅ Fazer build do backend (Node.js + Express)
2. ✅ Fazer build do frontend (React + Vite)
3. ✅ Iniciar ambos os serviços automaticamente

### Acessando o Jogo

Abra seu navegador em:

```
http://localhost:5173
```

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3000
- **Health Check**: http://localhost:3000/health

### Parando os Serviços

```bash
docker compose down
```

## 📁 Estrutura do Projeto

```
catch-the-bugs/
├── backend/                          # API Node.js + Express
│   ├── src/
│   │   └── index.js                 # Servidor principal
│   ├── Dockerfile                   # Build do backend
│   └── package.json                 # Dependências
│
├── frontend/                         # React + Vite
│   ├── src/
│   │   ├── components/
│   │   │   ├── StartScreen.jsx      # Tela inicial
│   │   │   ├── GameScreen.jsx       # Tela do jogo
│   │   │   └── LeaderboardScreen.jsx# Leaderboard
│   │   ├── App.jsx                  # Componente raiz
│   │   ├── main.jsx                 # Entry point
│   │   ├── App.css                  # Estilos do app
│   │   └── index.css                # Estilos globais
│   ├── index.html                   # HTML principal
│   ├── vite.config.js               # Config do Vite
│   ├── Dockerfile                   # Build do frontend
│   └── package.json                 # Dependências
│
├── docker-compose.yml               # Orquestração dos containers
└── README.md                         # Este arquivo
```

## 🛠️ Tecnologias Utilizadas

### Backend
- **Node.js** (v20 Alpine)
- **Express.js** - Framework web
- **CORS** - Cross-Origin Resource Sharing
- **Armazenamento em memória** - Sem banco de dados externo

### Frontend
- **React 18** - Biblioteca UI
- **Vite** - Build tool rápido
- **CSS3** - Estilos modernos e responsivos

### Infraestrutura
- **Docker** - Containerização
- **Docker Compose** - Orquestração

## 📡 API do Backend

### Endpoints Disponíveis

#### `GET /health`
Verifica se o servidor está funcionando.

**Resposta:**
```json
{ "status": "ok" }
```

#### `GET /leaderboard`
Retorna os 10 melhores scores ordenados do maior para o menor.

**Resposta:**
```json
[
  {
    "name": "João Silva",
    "score": 25,
    "timestamp": "2026-05-17T10:30:00.000Z"
  },
  {
    "name": "Maria Santos",
    "score": 22,
    "timestamp": "2026-05-17T10:25:00.000Z"
  }
]
```

#### `POST /score`
Registra um novo score do jogador.

**Request Body:**
```json
{
  "name": "João Silva",
  "score": 25
}
```

**Resposta:**
```json
{
  "message": "Score registrado com sucesso",
  "leaderboard": [...]
}
```

## 🎯 Fluxo do Jogo

```
[Start Screen] → Digite seu nome
       ↓
[Game Screen]  → 30 segundos para clicar em bugs
       ↓
[Leaderboard]  → Veja seu score e os top 10
       ↓
[Jogar Novamente?] → Volta para Start Screen
```

## 🎨 Recursos Visuais

- **Design moderno** com gradientes visuais
- **Animações suaves** em botões e transições
- **Emojis** para representar os bugs (🐛)
- **Layout responsivo** que funciona em mobile
- **Feedback visual** imediato ao clicar nos bugs
- **Leaderboard com medalhas** (🥇 🥈 🥉)

## ⚙️ Configuração Avançada

### Variáveis de Ambiente

No `docker-compose.yml`, você pode alterar:

```yaml
# Backend - Porta padrão: 3000
environment:
  - PORT=3000

# Frontend - Porta padrão: 5173
ports:
  - "5173:5173"
```

## 🐛 Tratamento de Erros

O frontend possui tratamento básico para:
- ❌ Conexão com backend indisponível
- ❌ Erros de rede ao enviar score
- ❌ Validação de entrada (nome vazio/muito longo)

## 📊 Limitações Atuais

- ⚠️ **Scores em memória** - Serão perdidos ao reiniciar o backend
- ⚠️ **Sem autenticação** - Qualquer um pode registrar scores
- ⚠️ **Sem banco de dados** - Apenas top 10 scores mantidos

Para uma versão em produção, considere adicionar:
- PostgreSQL ou MongoDB para persistência
- Autenticação de usuários
- Rate limiting
- Validação mais robusta

## 🚨 Troubleshooting

### Erro: "Cannot GET /"
- Verifique se o frontend foi feito build corretamente
- Tente `docker compose down` e `docker compose up --build` novamente

### Erro: "Failed to fetch from backend"
- Verifique se o backend está rodando: `docker ps`
- Confirme que os containers estão na mesma rede

### Erro: "Port 3000 already in use"
- Mude a porta no `docker-compose.yml`:
  ```yaml
  ports:
    - "3001:3000"  # Use 3001 em vez de 3000
  ```

### Erro: "Port 5173 already in use"
- Mude a porta no `docker-compose.yml`:
  ```yaml
  ports:
    - "5174:5173"  # Use 5174 em vez de 5173
  ```

## 📝 Exemplos de Uso

### Testar o backend manualmente
```bash
# Health check
curl http://localhost:3000/health

# Obter leaderboard
curl http://localhost:3000/leaderboard

# Enviar um score
curl -X POST http://localhost:3000/score \
  -H "Content-Type: application/json" \
  -d '{"name":"João","score":25}'
```

## 👨‍💻 Desenvolvimento Local (sem Docker)

Se quiser desenvolver sem Docker:

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend (em outro terminal)
```bash
cd frontend
npm install
npm run dev
```

Acesse http://localhost:5173

## 📄 Licença

Este projeto é open source e você é livre para usar, modificar e distribuir.

---

**Divirta-se caçando bugs! 🐛🎮**