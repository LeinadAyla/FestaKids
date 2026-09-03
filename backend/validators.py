import re
from marshmallow import Schema, fields, validate, ValidationError

def sanitize_string(val):
    if not isinstance(val, str):
        return val
    # Remove tags HTML e caracteres potencialmente perigosos para prevenir XSS/Injeção
    clean = re.sub(r'<[^>]*?>', '', val)
    return clean.strip()

class SanitizedString(fields.String):
    def _deserialize(self, value, attr, data, **kwargs):
        value = super()._deserialize(value, attr, data, **kwargs)
        return sanitize_string(value)

class PrestadorCreateSchema(Schema):
    nome = SanitizedString(required=True, validate=validate.Length(min=2, max=100))
    contato = SanitizedString(required=True, validate=validate.Length(min=3, max=50))

class FestaCreateSchema(Schema):
    data = fields.Date(required=True, format='%Y-%m-%d')
    tema = SanitizedString(required=True, validate=validate.Length(min=2, max=100))
    prestador_id = fields.Integer(required=True, validate=validate.Range(min=1))

prestador_create_schema = PrestadorCreateSchema()
festa_create_schema = FestaCreateSchema()
