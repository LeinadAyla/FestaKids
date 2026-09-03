#!/bin/bash

# Script de Deploy Automatizado - Mimos da Ayla / FestaKids
# Versão Sênior - Com tratamento de erros e redirecionamentos

echo "🚀 Iniciando o processo de decolagem do site..."

# 1. Entrar na pasta correta
cd "$(dirname "$0")"

# 2. Limpeza de segurança
echo "🧹 Limpando vestígios antigos..."
rm -rf dist

# 3. Build do projeto (Vite)
echo "🏗️  Construindo a versão de produção..."
./node_modules/.bin/vite build

# 4. Verificar se o build deu certo
if [ ! -d "dist" ]; then
  echo "❌ ERRO: A pasta 'dist' não foi criada. O deploy foi cancelado."
  exit 1
fi

# 5. Configuração de Rotas (ESSENCIAL para React Router)
# Isso impede o erro 404 quando o cliente dá F5 na página /galeria ou /temas
echo "🔗 Configurando redirecionamentos (Magic _redirects)..."
echo "/* /index.html 200" > dist/_redirects

# 6. Deploy para Produção
echo "🌐 Enviando arquivos para o Netlify..."
# O --prod envia direto para o site oficial
# O --dir=dist aponta para a pasta correta
npx netlify-cli deploy --prod --dir=dist

if [ $? -eq 0 ]; then
  echo "--------------------------------------------------------"
  echo "✨ PARABÉNS! O site da Mimos da Ayla está no ar! 🚀"
  echo "--------------------------------------------------------"
else
  echo "❌ Ops! Algo deu errado no envio para o Netlify."
  echo "Dica: Tente rodar 'npx netlify login' e depois 'npx netlify link' antes de rodar o deploy."
fi
