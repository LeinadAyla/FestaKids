from flask import Blueprint, jsonify, request
from models import db, Prestador, prestador_schema, prestadores_schema
from validators import prestador_create_schema
from marshmallow import ValidationError

prestadores_bp = Blueprint('prestadores', __name__)

@prestadores_bp.route('/prestadores', methods=['GET'])
def get_prestadores():
    try:
        prestadores = Prestador.query.all()
        return jsonify(prestadores_schema.dump(prestadores)), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@prestadores_bp.route('/prestadores', methods=['POST'])
def create_prestador():
    try:
        json_data = request.get_json()
        if not json_data:
            return jsonify({'error': 'Dados JSON não fornecidos'}), 400
        
        # Validação estrita via Marshmallow
        data = prestador_create_schema.load(json_data)

        novo_prestador = Prestador(nome=data['nome'], contato=data['contato'])
        db.session.add(novo_prestador)
        db.session.commit()
        return jsonify(prestador_schema.dump(novo_prestador)), 201
    except ValidationError as err:
        return jsonify({'error': 'Dados inválidos', 'messages': err.messages}), 400
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 400
