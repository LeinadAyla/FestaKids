#!/bin/bash

# Pasta de destino
DEST="frontend/src/assets/images/temas"

# Criar pasta
mkdir -p "$DEST"

echo "📥 Baixando imagens do Picsum (garantindo que são imagens reais)..."

TEMAS=("pirata" "princesas" "safari" "astronauta" "doces" "herois")

for TEMA in "${TEMAS[@]}"; do
    URL="https://picsum.photos/seed/$TEMA/800/600"
    
    echo "Baixando $TEMA..."
    curl -L "$URL" -o "$DEST/$TEMA.jpg" --silent
done

echo "✅ Imagens baixadas com sucesso em $DEST!"
