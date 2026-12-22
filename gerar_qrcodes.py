import os
import qrcode

# Link base do seu site no GitHub Pages
BASE_URL = "https://jeftedamaceno.github.io/caca-ao-tesouro-Gisele-/"

# Pasta onde os QR Codes serão salvos
PASTA_SAIDA = "qrcodes_gisele"
os.makedirs(PASTA_SAIDA, exist_ok=True)

for numero in range(1, 9):
    link = f"{BASE_URL}?pista={numero}"

    # Configuração do QR Code (alta qualidade para impressão)
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_H,  # Aguenta pequenos amassados/dobras
        box_size=12,
        border=4,
    )
    qr.add_data(link)
    qr.make(fit=True)

    # Cria a imagem (você pode trocar a cor, ex: fill_color="#e91e63")
    img = qr.make_image(fill_color="black", back_color="white")

    nome_arquivo = os.path.join(PASTA_SAIDA, f"qrcode_pista_{numero}.png")
    img.save(nome_arquivo)
    print(f"Gerado: {nome_arquivo} -> {link}")

print(f"\nPronto! Todos os 8 QR Codes estão na pasta '{PASTA_SAIDA}'.")