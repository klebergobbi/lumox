# 🚀 Lumox - Quick Start Guide

## ⚡ Opção 1: Setup Automático (RECOMENDADO)

### Passo 1: Executar Setup Completo

```bash
# Duplo clique no arquivo ou execute no terminal:
SETUP.bat
```

Este script irá:
- ✅ Iniciar PostgreSQL e Redis no Docker
- ✅ Instalar todas as dependências do backend
- ✅ Configurar o banco de dados com Prisma
- ✅ Instalar todas as dependências do frontend
- ✅ Criar arquivos .env

### Passo 2: Configurar Gemini API Key

1. Abra o arquivo `backend/.env`
2. Adicione sua chave da API Gemini:
   ```env
   GEMINI_API_KEY=sua-chave-aqui
   ```
3. Obtenha a chave em: https://makersuite.google.com/app/apikey

### Passo 3: Iniciar os Servidores

**Terminal 1 - Backend:**
```bash
START_BACKEND.bat
```

**Terminal 2 - Frontend:**
```bash
START_FRONTEND.bat
```

### Passo 4: Acessar a Aplicação

- **Frontend**: http://localhost:5174
- **API Docs**: http://localhost:3000/api/docs
- **Login**:
  - Email: `admin@lumox.com`
  - Senha: `password123`

---

## 🛠️ Opção 2: Setup Manual

### 1. Iniciar Infraestrutura Docker

```bash
docker-compose up -d postgres redis
```

### 2. Setup do Backend

```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev
npm run prisma:seed
npm run start:dev
```

### 3. Setup do Frontend (em outro terminal)

```bash
cd frontend
npm install
npm run dev
```

---

## ❌ Troubleshooting

### Porta 5174 em uso

O Vite está configurado para usar automaticamente a próxima porta disponível. Veja no console qual porta está sendo usada.

### Docker não inicia

Certifique-se que o Docker Desktop está rodando.

### Erro no Prisma

```bash
cd backend
npx prisma generate
npx prisma migrate reset
npm run prisma:seed
```

### node_modules corrompido

```bash
# Backend
cd backend
rm -rf node_modules
npm install

# Frontend
cd frontend
rm -rf node_modules
npm install
```

### Limpar tudo e começar de novo

```bash
docker-compose down -v
rm -rf backend/node_modules frontend/node_modules
SETUP.bat
```

---

## 📁 Estrutura de Scripts

- `SETUP.bat` - Setup inicial completo
- `START_BACKEND.bat` - Inicia apenas o backend
- `START_FRONTEND.bat` - Inicia apenas o frontend

---

## 🎓 Próximos Passos

1. Explore a API em: http://localhost:3000/api/docs
2. Teste a geração de aulas com IA
3. Navegue pelas aulas existentes
4. Confira o dashboard com estatísticas

---

## 📚 Documentação Adicional

- `README.md` - Documentação completa
- `DEVELOPMENT_SUMMARY.md` - Resumo técnico
- `COMMANDS.md` - Referência de comandos

---

**Desenvolvido por Kleber Cavalcanti**
