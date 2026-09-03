from flask import Blueprint, jsonify

temas_bp = Blueprint('temas', __name__)

TEMAS_POR_DIA = {
    0: "Festa do Pijama Monstruosa (Segunda)",
    1: "Aventura Pirata (Terça)",
    2: "Exploradores do Espaço (Quarta)",
    3: "Oficina de Super-Heróis (Quinta)",
    4: "Baile das Princesas e Príncipes (Sexta)",
    5: "Viagem ao Mundo dos Dinossauros (Sábado)",
    6: "Caça ao Tesouro na Selva (Domingo)",
}

TEMAS_INSPIRACAO = [
    {
        'id': 1, 
        'nome': 'Aventura Pirata', 
        'imagem': 'https://img.freepik.com/fotos-premium/mesa-de-aniversario-com-tema-pirata-com-bolo-e-doces_1025175-10323.jpg'
    },
    {
        'id': 2, 
        'nome': 'Princesas', 
        'imagem': 'https://img.freepik.com/fotos-premium/decoracao-de-festa-de-aniversario-para-menina-com-tema-de-princesa-mesa-com-doces-e-bolo_1025175-9321.jpg'
    },
    {
        'id': 3, 
        'nome': 'Safari', 
        'imagem': 'https://img.freepik.com/fotos-premium/decoracao-de-festa-infantil-com-tema-safari-mesa-de-doces-personalizada-com-animais-da-selva_1025175-8452.jpg'
    },
    {
        'id': 4, 
        'nome': 'Mimos da Ayla (Premium)', 
        'imagem': 'https://img.freepik.com/fotos-premium/mesa-de-doces-luxuosa-para-festa-infantil-com-baloes-e-decoracao-personalizada_1025175-7210.jpg'
    },
    {
        'id': 5, 
        'nome': 'Astronauta (Exploração Espacial)', 
        'imagem': 'https://img.freepik.com/fotos-premium/decoracao-de-festa-de-aniversario-com-tema-espacial-astronauta-e-foguete-mesa-com-doces-azuis_1025175-11245.jpg'
    },
    {
        'id': 6, 
        'nome': 'Jardim Encantado', 
        'imagem': 'https://img.freepik.com/fotos-premium/decoracao-de-festa-infantil-tema-jardim-encantado-com-muitas-flores-e-borboletas_1025175-6541.jpg'
    }
]

@temas_bp.route('/temas', methods=['GET'])
def get_temas():
    return jsonify(TEMAS_INSPIRACAO), 200
