
import os
from flask import Flask, jsonify, request
from flask_cors import CORS
from datetime import datetime

from models import db, ma, Prestador, Festa, prestadores_schema, festas_schema, festa_schema

# --- Configuração do App ---
app = Flask(__name__)
CORS(app)  # Habilita o CORS para o frontend acessar

# --- Configuração do Banco de Dados (Diferencial Sênior) ---
# Garante que o DB seja criado na pasta /database, não importa de onde o script rode
project_dir = os.path.dirname(os.path.abspath(__file__))
database_dir = os.path.join(os.path.dirname(project_dir), 'database')
if not os.path.exists(database_dir):
    os.makedirs(database_dir)
database_file = f"sqlite:///{os.path.join(database_dir, 'festakids.db')}"

app.config["SQLALCHEMY_DATABASE_URI"] = database_file
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

# Inicializa as extensões
db.init_app(app)
ma.init_app(app)

# --- Lógica de Negócio e "Seed" de Dados (Diferencial Sênior) ---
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
    """Popula o banco com dados iniciais se estiver vazio."""
    # Verifica se já existem prestadores para não duplicar
    if Prestador.query.count() == 0:
        print("Banco de dados vazio. Populando com dados iniciais...")
        prestadores_iniciais = [
            Prestador(nome="Buffet Alegria Total", contato="contato@alegriatotal.com"),
            Prestador(nome="Mundo da Fantasia Festas", contato="orcamento@mundofantasia.com"),
            Prestador(nome="Animação & Cia", contato="animacao@cia.com"),
            Prestador(nome="Mimos da Ayla", contato="Decoração Personalizada"),
        ]
        for p in prestadores_iniciais:
            db.session.add(p)
        db.session.commit()
        print("Prestadores iniciais adicionados.")

# --- Rotas da API ---
@app.route('/prestadores', methods=['GET'])
def get_prestadores():
    """Retorna a lista de todos os prestadores."""
    todos_prestadores = Prestador.query.all()
    result = prestadores_schema.dump(todos_prestadores)
    return jsonify(result)

@app.route('/festas', methods=['GET'])
def get_festas():
    """Retorna a lista de todas as festas agendadas."""
    todas_festas = Festa.query.order_by(Festa.data).all()
    result = festas_schema.dump(todas_festas)
    return jsonify(result)

@app.route('/festas', methods=['POST'])
def add_festa():
    """Agenda uma nova festa."""
    data_str = request.json['data']
    prestador_id = request.json['prestador_id']

    # Validação simples
    if not data_str or not prestador_id:
        return jsonify({"erro": "Dados incompletos."}), 400

    # Lógica de negócio para definir o tema (Diferencial Sênior)
    try:
        data_obj = datetime.strptime(data_str, '%Y-%m-%d').date()
        dia_da_semana = data_obj.weekday()  # Segunda é 0, Domingo é 6
        tema_sugerido = TEMAS_POR_DIA.get(dia_da_semana, "Tema Livre")
    except ValueError:
        return jsonify({"erro": "Formato de data inválido. Use YYYY-MM-DD."}), 400

    nova_festa = Festa(
        data=data_obj,
        tema=tema_sugerido,
        prestador_id=prestador_id
    )

    db.session.add(nova_festa)
    db.session.commit()

    return festa_schema.jsonify(nova_festa), 201

# --- Inicialização ---
if __name__ == '__main__':
    with app.app_context():
        print("Verificando e criando o banco de dados, se necessário...")
        db.create_all()  # Cria as tabelas se não existirem
        seed_data()      # Popula com dados iniciais
    app.run(debug=True, port=5000)
