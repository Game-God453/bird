import requests
import os

ASSETS = {
    "bird_red.png": [
        "https://raw.githubusercontent.com/sourabhv/AngryBirdsPython/master/resources/images/red-bird.png",
        "https://raw.githubusercontent.com/Darshan09/Angry-Birds/master/resources/images/red-bird.png"
    ],
    "bird_yellow.png": [
        "https://raw.githubusercontent.com/sourabhv/AngryBirdsPython/master/resources/images/bird.png" # Sometimes yellow is default? No, let's look for others.
    ],
    "pig.png": [
        "https://raw.githubusercontent.com/sourabhv/AngryBirdsPython/master/resources/images/pig_failed.png"
    ],
    "wood.png": [
        "https://raw.githubusercontent.com/sourabhv/AngryBirdsPython/master/resources/images/wood.png"
    ],
    "background.jpg": [
        "https://raw.githubusercontent.com/sourabhv/AngryBirdsPython/master/resources/images/background3.png"
    ],
    "slingshot.png": [
        "https://raw.githubusercontent.com/sourabhv/AngryBirdsPython/master/resources/images/sling-3.png"
    ]
}

TARGET_DIR = "assets"
if not os.path.exists(TARGET_DIR):
    os.makedirs(TARGET_DIR)

def download(filename, urls):
    for url in urls:
        try:
            print(f"Trying {url}...")
            r = requests.get(url, timeout=5)
            if r.status_code == 200:
                with open(os.path.join(TARGET_DIR, filename), 'wb') as f:
                    f.write(r.content)
                print(f"Success: {filename}")
                return
        except Exception as e:
            print(f"Error: {e}")
    print(f"Failed to download {filename}")

for filename, urls in ASSETS.items():
    download(filename, urls)
