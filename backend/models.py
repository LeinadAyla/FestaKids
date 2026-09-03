from flask_sqlalchemy import SQLAlchemy
from flask_marshmallow import Marshmallow

db = SQLAlchemy()
ma = Marshmallow()

class Prestador(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    nome = db.Column(db.String(100), nullable=False)
    contato = db.Column(db.String(50), nullable=False)

    def __repr__(self):
        return f'<Prestador {self.nome}>'

class Festa(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    data = db.Column(db.Date, nullable=False, index=True)
    tema = db.Column(db.String(100), nullable=False, index=True)
    prestador_id = db.Column(db.Integer, db.ForeignKey('prestador.id'), nullable=False)
    prestador = db.relationship('Prestador', backref=db.backref('festas', lazy=True))

    def __repr__(self):
        return f'<Festa {self.id} - Tema {self.tema}>'

# Schemas para serialização (conversão para JSON)
class PrestadorSchema(ma.SQLAlchemyAutoSchema):
    class Meta:
        model = Prestador
        load_instance = True

class FestaSchema(ma.SQLAlchemyAutoSchema):
    class Meta:
        model = Festa
        include_fk = True
        load_instance = True
    
    prestador = ma.Nested(PrestadorSchema, only=("nome", "contato"))

prestador_schema = PrestadorSchema()
prestadores_schema = PrestadorSchema(many=True)
festa_schema = FestaSchema()
festas_schema = FestaSchema(many=True)
