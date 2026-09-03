#!/bin/bash

# --- Configurações Sênior: Mimos da Ayla Automation ---
# Este script automatiza o ambiente completo de desenvolvimento.

# 1. Limpeza de Portas (Resiliência)
echo "🔍 Verificando e limpando portas 8080 (Backend), 5173 (Frontend Principal) e 5174 (Frontend Orçamento)..."
fuser -k 8080/tcp 2>/dev/null || true
fuser -k 5173/tcp 2>/dev/null || true
fuser -k 5174/tcp 2>/dev/null || true

# 2. Inicialização do Backend (Flask)
echo "🚀 Iniciando Backend Python (Flask) na porta 8080..."
cd backend
source venv/bin/activate
# Rodar em segundo plano e redirecionar logs
python3 app.py > backend.log 2>&1 &
BACKEND_PID=$!
cd ..

# 3. Inicialização do Frontend Principal (Vite - Porta 5173)
echo "✨ Iniciando Frontend Principal na porta 5173..."
cd backend/frontend
# Rodar em segundo plano e redirecionar logs
npm run dev > frontend.log 2>&1 &
FRONTEND_PID=$!
cd ../..

# 4. Inicialização do Frontend de Orçamento (Vite - Porta 5174)
echo "💰 Iniciando Frontend de Orçamento na porta 5174..."
cd frontend
# Rodar em segundo plano e redirecionar logs
npm run dev > frontend_orcamento.log 2>&1 &
ORCAMENTO_PID=$!
cd ..

# 5. Aguardar inicialização (Delay de segurança)
echo "⏳ Aguardando servidores estabilizarem (5s)..."
sleep 5

# 6. Automação de URLs (WSL -> Windows Browser)
echo "🌐 Abrindo Central de Comando no navegador..."

DASHBOARD_URL="http://localhost:5174/dashboard.html"

echo "  -> Abrindo: $DASHBOARD_URL"
explorer.exe "$DASHBOARD_URL" 2>/dev/null || echo "     ⚠️ Falha ao abrir $DASHBOARD_URL (Verifique se explorer.exe está no PATH)"

echo ""
echo "✅ Ambiente pronto!"
echo "📡 Backend PID: $BACKEND_PID (Porta 8080)"
echo "🎨 Frontend Principal PID: $FRONTEND_PID (Porta 5173)"
echo "💰 Frontend Orçamento PID: $ORCAMENTO_PID (Porta 5174)"
echo "💡 Logs: 'tail -f backend/backend.log', 'tail -f backend/frontend/frontend.log' ou 'tail -f frontend/frontend_orcamento.log'"
echo "❌ Use 'kill $BACKEND_PID $FRONTEND_PID $ORCAMENTO_PID' para encerrar manualmente se necessário."

# Manter o script rodando para monitorar ou apenas sair se preferir
# Aqui vou apenas sair para que o terminal fique livre, mas os processos continuam em background.
