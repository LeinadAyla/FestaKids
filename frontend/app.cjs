const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 3000;
const API_BACKEND = 'http://localhost:8080';

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// --- SOLUÇÃO BLINDADA: Usando Regex pura para evitar erros de biblioteca ---
// Esta sintaxe /^\/api\/(.*)/ funciona em QUALQUER versão do Express/Node
app.all(/^\/api\/(.*)/, async (req, res) => {
    const method = req.method.toLowerCase();
    
    // Captura o que vem depois de /api/ usando o grupo da Regex
    const subPath = req.params[0]; 
    const url = `${API_BACKEND}/api/${subPath}`;
    
    console.log(`[Proxy] Direcionando ${req.method} para ${url}`);

    try {
        const axiosConfig = {
            method,
            url,
            headers: { 'Content-Type': 'application/json' },
            data: req.body
        };
        
        const response = await axios(axiosConfig);
        res.status(response.status).json(response.data);

    } catch (error) {
        if (error.response) {
            console.error('[Proxy] Erro Backend:', error.response.status);
            res.status(error.response.status).json(error.response.data);
        } else {
            console.error('[Proxy] Erro Conexão:', error.message);
            res.status(500).json({ error: 'Falha ao conectar no Flask (Porta 5000)' });
        }
    }
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const server = app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`✅ FRONTEND ONLINE: http://localhost:${PORT}`);
    console.log(`📡 CONECTADO AO BACKEND: ${API_BACKEND}`);
    console.log(`=========================================`);
});

server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`❌ Erro: A porta ${PORT} já está em uso.`);
    } else {
        console.error(`❌ Erro no servidor:`, err.message);
    }
});