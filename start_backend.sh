#!/bin/bash
# Script de Inicialização Sênior - Mimos da Ayla Backend
PROJECT_ROOT=$(pwd)
echo "🚀 Limpando porta 8080..."
fuser -k 8080/tcp 2>/dev/null || true
echo "✨ Iniciando Flask com Python do VENV..."
# Aponta diretamente para o executável do ambiente virtual
./backend/venv/bin/python3 backend/app.py
