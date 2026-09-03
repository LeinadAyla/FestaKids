from flask import Blueprint, request, jsonify
import jwt
import datetime
from auth import db, User, Tenant, SECRET_KEY, user_schema

auth_bp = Blueprint('auth_bp', __name__)

@auth_bp.route('/auth/register', methods=['POST'])
def register():
    data = request.get_json() or {}
    email = data.get('email')
    password = data.get('password')
    tenant_name = data.get('tenant_name') or f"Espaço de {email.split('@')[0] if email else 'Cliente'}"

    if not email or not password:
        return jsonify({'error': 'Email e senha são obrigatórios'}), 400

    if User.query.filter_by(email=email).first():
        return jsonify({'error': 'E-mail já cadastrado'}), 400

    # Criação do Tenant (Multi-Tenancy)
    tenant = Tenant(nome=tenant_name)
    db.session.add(tenant)
    db.session.flush()

    # Criação do Usuário
    user = User(email=email, tenant_id=tenant.id)
    user.set_password(password)
    db.session.add(user)
    db.session.commit()

    return jsonify({
        'message': 'Conta criada com sucesso',
        'user': user_schema.dump(user)
    }), 201

@auth_bp.route('/auth/login', methods=['POST'])
def login():
    data = request.get_json() or {}
    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return jsonify({'error': 'Email e senha são obrigatórios'}), 400

    user = User.query.filter_by(email=email).first()
    if not user or not user.check_password(password):
        return jsonify({'error': 'Credenciais inválidas'}), 401

    # Geração do Token JWT (Validade de 24h)
    payload = {
        'sub': user.id,
        'email': user.email,
        'tenant_id': user.tenant_id,
        'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=24)
    }
    token = jwt.encode(payload, SECRET_KEY, algorithm='HS256')

    return jsonify({
        'access_token': token,
        'token_type': 'Bearer',
        'user': user_schema.dump(user)
    }), 200
