from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

prestadores_db = [
    {"id": 1, "nome": "Mimos da Ayla", "categoria": "Decoração"},
    {"id": 2, "nome": "Buffet Kids Express", "categoria": "Alimentação"},
    {"id": 3, "nome": "Magic Shows Manaus", "categoria": "Entretenimento"}
]

temas_db = [
    {"id": 1, "nome": "Princesas", "descricao": "Exclusivo Mimos da Ayla"},
    {"id": 2, "nome": "Heróis", "descricao": "Exclusivo Mimos da Ayla"},
    {"id": 3, "nome": "Safari", "descricao": "Exclusivo Mimos da Ayla"}
]

agendamentos_db = []

@app.route('/v1/prestadores', methods=['GET'])
def get_prestadores():
    return jsonify(prestadores_db), 200

@app.route('/v1/temas', methods=['GET'])
def get_temas():
    return jsonify(temas_db), 200

@app.route('/v1/agendamentos', methods=['GET', 'POST'])
def handle_agendamentos():
    if request.method == 'POST':
        data = request.get_json() or {}
        agendamentos_db.append(data)
        return jsonify({"message": "Agendamento criado com sucesso", "data": data}), 201
    return jsonify(agendamentos_db), 200

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
