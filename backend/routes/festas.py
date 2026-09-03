from flask import Blueprint, jsonify, request
from models import db, Festa, festa_schema, festas_schema
from validators import festa_create_schema
from datetime import datetime
from marshmallow import ValidationError

festas_bp = Blueprint('festas', __name__)

@festas_bp.route('/festas', methods=['GET'])
def get_festas():
    try:
        festas = Festa.query.all()
        return jsonify(festas_schema.dump(festas)), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@festas_bp.route('/festas', methods=['POST'])
def create_festa():
    try:
        json_data = request.get_json()
        if not json_data:
            return jsonify({'error': 'Dados JSON não fornecidos'}), 400
        
        # Validação estrita via Marshmallow
        data = festa_create_schema.load(json_data)

        nova_festa = Festa(
            data=data['data'],
            tema=data['tema'],
            prestador_id=data['prestador_id']
        )
        db.session.add(nova_festa)
        db.session.commit()
        return jsonify(festa_schema.dump(nova_festa)), 201
    except ValidationError as err:
        return jsonify({'error': 'Dados inválidos', 'messages': err.messages}), 400
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 400

@festas_bp.route('/festas/<int:id>', methods=['DELETE'])
def delete_festa(id):
    try:
        festa = Festa.query.get_or_404(id)
        db.session.delete(festa)
        db.session.commit()
        return jsonify({'message': 'Festa removida com sucesso'}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500
