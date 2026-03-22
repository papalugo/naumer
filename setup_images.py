import os
import urllib.request

# Configuration (Updated with FRESH Signed URLs from 2026-03-22)
DIRECTORIES = [
    "public/banners",
    "public/highlights",
    "public/others"
]

# The move part was already done by the user, but we keep it here for completeness
ASSETS = {
    "public/banners/banner-1.webp": "banner-1.webp",
    "public/banners/banner-2.webp": "banner-2.webp",
    "public/banners/banner-3.webp": "banner-3.webp",
    "public/banners/banner-4.webp": "banner-4.webp",
    "public/others/logo-inline.svg": "logo-inline.svg"
}

DOWNLOADS = {
    # Highlights (Fresh Signed URLs)
    "public/highlights/roto-5e.webp": "https://minio-api.nauber.com.br/nauber-media/imagens/produtos/Roto-5e.webp?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=G7VCoiaIDKtGzFWW%2F20260322%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20260322T202238Z&X-Amz-Expires=604800&X-Amz-SignedHeaders=host&X-Amz-Signature=5cf4fcff648f8b8f01b4bcb80aaddd50a6240b1d20126d041032daf16836f782",
    "public/highlights/lx-e.webp": "https://minio-api.nauber.com.br/nauber-media/imagens/produtos/WhatsApp_Image_2023-11-25_at_02.54.32_com_logo.webp?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=G7VCoiaIDKtGzFWW%2F20260322%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20260322T202238Z&X-Amz-Expires=604800&X-Amz-SignedHeaders=host&X-Amz-Signature=334a39ec8fb8f8b5669a24befeb7ce263497eaefb72c3b307e023b34aba1a195",
    "public/highlights/d-20.webp": "https://minio-api.nauber.com.br/nauber-media/imagens/produtos/D-20_Na9ok66.webp?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=G7VCoiaIDKtGzFWW%2F20260322%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20260322T202238Z&X-Amz-Expires=604800&X-Amz-SignedHeaders=host&X-Amz-Signature=71b0e0fcb15ce78296514e8261477e9c525a39baf63ae3c95d75cacdfdb42cfc",
    "public/highlights/d-20g.webp": "https://minio-api.nauber.com.br/nauber-media/imagens/produtos/D-20G.webp?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=G7VCoiaIDKtGzFWW%2F20260322%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20260322T202238Z&X-Amz-Expires=604800&X-Amz-SignedHeaders=host&X-Amz-Signature=5a152ceeec4f9fa4f22686d8f8ae69bffd185ee0d022bda4d404c9d399792b6c",
    
    # Backgrounds
    "public/others/bg-revenda.png": "https://www.nauber.com.br/static/BG-revenda.png",
    "public/others/logo-revenda.png": "https://www.nauber.com.br/static/logo-revenda.png",
    "public/others/profissionais-bg.webp": "https://minio-api.nauber.com.br/nauber-media/imagens/home/1920_x_1080_desktop.webp?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=G7VCoiaIDKtGzFWW%2F20260322%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20260322T202238Z&X-Amz-Expires=604800&X-Amz-SignedHeaders=host&X-Amz-Signature=b385527e9debc4d52b6f7fe9ccafd129b90a07018f2d5f9a691b3e0b23e1661f",
    "public/others/bg-destaques.jpg": "https://www.nauber.com.br/static/BG.jpg",
    "public/others/conheca_o_sistema.svg": "https://www.nauber.com.br/static/conheca_o_sistema.svg",
    "public/others/base_de_conhecimento.svg": "https://www.nauber.com.br/static/base_de_conhecimento.svg"
}

def setup():
    print("--- Nauber Asset Setup (Version 3 - Fix 403) ---")
    
    # Create directories
    for d in DIRECTORIES:
        os.makedirs(d, exist_ok=True)
    
    # Move files (if still in root)
    for target, source in ASSETS.items():
        source_path = os.path.join("public", source)
        if os.path.exists(source_path) and not os.path.isdir(source_path):
            os.rename(source_path, target)
            print(f"Moved: {source} -> {target}")

    # Download with custom headers
    print("\n--- Downloading Images ---")
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
    }

    for local_path, url in DOWNLOADS.items():
        if os.path.exists(local_path):
            print(f"Skipping (Exists): {local_path}")
            continue

        try:
            print(f"Downloading: {local_path} ...", end="", flush=True)
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req) as response:
                with open(local_path, 'wb') as f:
                    f.write(response.read())
            print(" DONE!")
        except Exception as e:
            print(f" FAILED! ({e})")

    print("\nSetup Complete!")

if __name__ == "__main__":
    setup()
