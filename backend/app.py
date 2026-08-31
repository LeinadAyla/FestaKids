import os
from flask import Flask, jsonify, request
from flask_cors import CORS
from datetime import datetime
import time
from collections import defaultdict

from models import db, ma, Prestador, Festa, prestadores_schema, festas_schema, festa_schema
from auth import Tenant, User, jwt_required
from routes.auth_routes import auth_bp

# Importação dos novos Blueprints modulares
from routes.festas import festas_bp
from routes.prestadores import prestadores_bp
from routes.temas import temas_bp

# --- Configuração do App ---
app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": ["http://localhost:5173", "http://127.0.0.1:5173"]}}, supports_credentials=True)

# --- Rate Limiting Simples em Memória para POST (Prevenção de Abuso) ---
rate_limit_store = defaultdict(list)
RATE_LIMIT_MAX_REQUESTS = 5
RATE_LIMIT_WINDOW_SECONDS = 60

@app.before_request
def security_and_rate_limiting():
    # Headers de Segurança
    if request.method == 'POST' and request.path.startswith('/api/'):
        client_ip = request.remote_addr or 'unknown'
        now = time.time()
        
        # Limpa timestamps antigos
        rate_limit_store[client_ip] = [t for t in rate_limit_store[client_ip] if now - t < RATE_LIMIT_WINDOW_SECONDS]
        
        if len(rate_limit_store[client_ip]) >= RATE_LIMIT_MAX_REQUESTS:
            return jsonify({'error': 'Muitas requisições. Tente novamente mais tarde.'}), 429
            
        rate_limit_store[client_ip].append(now)

@app.after_request
def add_security_headers(response):
    response.headers['X-Content-Type-Options'] = 'nosniff'
    response.headers['X-Frame-Options'] = 'DENY'
    response.headers['X-XSS-Protection'] = '1; mode=block'
    response.headers['Content-Security-Policy'] = "default-src 'self' http://localhost:5173 http://127.0.0.1:5173 https://img.freepik.com 'unsafe-inline' 'unsafe-eval';"
    return response

# --- Configuração do Banco de Dados (Resiliente) ---
project_dir = os.path.dirname(os.path.abspath(__file__))
database_dir = os.path.join(os.path.dirname(project_dir), 'database')
if not os.path.exists(database_dir):
    os.makedirs(database_dir)
database_file = f"sqlite:///{os.path.join(database_dir, 'festakids.db')}"

app.config["SQLALCHEMY_DATABASE_URI"] = database_file
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db.init_app(app)
ma.init_app(app)

# Registro dos Blueprints sob o prefixo /api para manter compatibilidade total
app.register_blueprint(festas_bp, url_prefix='/api')
app.register_blueprint(prestadores_bp, url_prefix='/api')
app.register_blueprint(temas_bp, url_prefix='/api')
app.register_blueprint(auth_bp, url_prefix='/api')

TEMAS_POR_DIA = {
    0: "Festa do Pijama Monstruosa (Segunda)",
    1: "Aventura Pirata (Terça)",
    2: "Exploradores do Espaço (Quarta)",
    3: "Oficina de Super-Heróis (Quinta)",
    4: "Baile das Princesas e Príncipes (Sexta)",
    5: "Viagem ao Mundo dos Dinossauros (Sábado)",
    6: "Caça ao Tesouro na Selva (Domingo)",
}

def seed_data():
    """Popula o banco com dados iniciais de forma limpa."""
    try:
        Festa.query.delete()
        Prestador.query.delete()
        
        prestadores_iniciais = [
            Prestador(nome="Buffet Alegria Total", contato="contato@alegriatotal.com"),
            Prestador(nome="Mundo da Fantasia Festas", contato="orcamento@mundofantasia.com"),
            Prestador(nome="Animação & Cia", contato="animacao@cia.com"),
            Prestador(nome="Mimos da Ayla", contato="Decoração Personalizada ⭐")
        ]
        
        for p in prestadores_iniciais:
            db.session.add(p)
        
        db.session.flush()

        from datetime import date, timedelta
        festa1 = Festa(data=date.today() + timedelta(days=15), tema="Aventura Pirata", prestador_id=prestadores_iniciais[0].id)
        festa2 = Festa(data=date.today() + timedelta(days=30), tema="Princesas", prestador_id=prestadores_iniciais[3].id)
        
        db.session.add(festa1)
        db.session.add(festa2)
        
        db.session.commit()
        print("✅ Sistema pronto: Prestadores, Temas e Agendamentos sincronizados via arquitetura modular.")
    except Exception as e:
        db.session.rollback()
        print(f"❌ Erro ao popular dados: {e}")

# --- Inicialização ---
if __name__ == '__main__':
    with app.app_context():
        db.create_all()
        seed_data()
    app.run(debug=True, port=8080)
