# FestaKids - Sistema de Gestão de Festas

[![Python](https://img.shields.io/badge/python-3.8%2B-blue?logo=python&logoColor=white)](https://www.python.org/)
[![Flask](https://img.shields.io/badge/flask-2.0-lightgrey?logo=flask&logoColor=white)](https://flask.palletsprojects.com/)
[![React](https://img.shields.io/badge/react-18.0-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/typescript-5.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/node.js-%3E%3D18-brightgreen?logo=node.js&logoColor=white)](https://nodejs.org/)
[![TailwindCSS](https://img.shields.io/badge/tailwindcss-3.0-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Bash](https://img.shields.io/badge/bash-%E2%89%A54-4EAA25?logo=gnu-bash&logoColor=white)](https://www.gnu.org/software/bash/)
[![OpenWeather](https://img.shields.io/badge/openweather-API-orange?logo=openweathermap&logoColor=white)](https://openweathermap.org/)

Este é um projeto **Full Stack moderno** para gestão de festas infantis, contando com uma API RESTful em **Flask (Python)** e uma interface reativa em **React + TypeScript + TailwindCSS (Vite)**.

## 📐 Visão Geral da Arquitetura

- `FestaKids/`: Diretório raiz do projeto.
- `backend/`: API RESTful em Flask responsável pela autenticação (JWT), regras de negócio e persistência de dados.
- `frontend/`: Aplicação Single Page (SPA) moderna em React com TypeScript, controle de tema Clean/Dark, suporte a WhatsApp Web e integração com previsão do tempo.
- `database/`: Diretório para armazenamento local do banco de dados SQLite (`festakids.db`).

## 📋 Pré-requisitos

Antes de começar, garanta que você tenha os seguintes softwares instalados em seu sistema:

- **Python 3.8+**
- **Node.js 18+**
- **npm** (incluso com o Node.js)

## ⚡ Como Executar o Projeto

Para rodar a aplicação localmente, você precisará de dois terminais abertos simultaneamente.

### 1. Backend (Flask API)

**Terminal 1:**

```bash
# Navegue até a pasta do backend
cd backend

# Ative o ambiente virtual
# Linux/macOS:
source venv/bin/activate
# Windows:
.\venv\Scripts\activate

# Instale as dependências
pip install -r requirements.txt

# Inicie a API Flask
python app.py
