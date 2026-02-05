# FestaKids - Sistema de Gestão de Festas

Este é um projeto Full Stack para gestão de festas infantis, com um backend em Flask (Python) e um frontend em Node.js (Express).

## Visão Geral da Arquitetura

-   `FestaKids/`: Diretório raiz do projeto.
    -   `backend/`: Contém a API RESTful em Flask, responsável pela lógica de negócio e persistência de dados.
    -   `frontend/`: Contém o servidor Node.js que serve a interface do usuário e atua como um proxy para o backend.
    -   `database/`: Onde o arquivo do banco de dados (`festakids.db`) é criado e armazenado automaticamente.

## Pré-requisitos

Antes de começar, garanta que você tenha os seguintes softwares instalados:
-   Python 3.8+
-   Node.js 14+
-   npm (geralmente instalado com o Node.js)

## Como Executar o Projeto

Para rodar o projeto, você precisará de **dois terminais abertos simultaneamente**: um para o backend e outro para o frontend.

---

### 1. Backend (Flask API)

**Terminal 1:**

1.  **Navegue até a pasta do backend:**
    ```bash
    cd FestaKids/backend
    ```

2.  **Ative o ambiente virtual:**
    -   No Linux ou macOS:
        ```bash
        source venv/bin/activate
        ```
    -   No Windows:
        ```bash
        .\venv\Scripts\activate
        ```

3.  **Instale as dependências do Python:**
    ```bash
    pip install -r requirements.txt
    ```

4.  **Inicie o servidor backend:**
    ```bash
    python app.py
    ```

O servidor Flask será iniciado na porta `5000`. O banco de dados e os dados iniciais serão criados automaticamente na primeira execução.

---

### 2. Frontend (Servidor Node.js)

**Terminal 2:**

1.  **Navegue até a pasta do frontend:**
    ```bash
    cd FestaKids/frontend
    ```

2.  **Instale as dependências do Node.js:**
    ```bash
    npm install
    ```

3.  **Inicie o servidor frontend:**
    ```bash
    node app.js
    ```

O servidor Node.js será iniciado na porta `3000`.

---

## Utilização

Após iniciar ambos os servidores, abra seu navegador e acesse a interface do usuário através do seguinte endereço:

**`http://localhost:3000`**

Você poderá ver a lista de prestadores, agendar festas com temas dinâmicos baseados no dia da semana e ver a lista de festas já agendadas.

---

## Funcionalidades de Localização

Como um diferencial, o sistema agora inclui uma saudação inteligente que personaliza a experiência do usuário com base no horário local de Manaus (Amazonas).

-   **Detecção de Fuso Horário (GMT-4):** O frontend calcula o horário atual ajustado para o fuso UTC-4, garantindo que a saudação seja consistente para todos os usuários, independentemente de sua localização.
-   **Saudação Dinâmica:** A mensagem de boas-vindas no topo da página muda automaticamente para "Bom dia", "Boa tarde" ou "Boa noite" de acordo com o período do dia em Manaus.