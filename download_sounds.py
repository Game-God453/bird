import requests
import os

# Try another source or structure
SOUNDS = {
    "bird_fly.mp3": "https://raw.githubusercontent.com/lrusso/AngryBirds/master/resources/sounds/bird_01_flying.mp3",
    "bird_select.mp3": "https://raw.githubusercontent.com/lrusso/AngryBirds/master/resources/sounds/bird_01_select.mp3",
    "pig_destroy.mp3": "https://raw.githubusercontent.com/lrusso/AngryBirds/master/resources/sounds/pig_01_damage.mp3", # Guess
    "wood_destroy.mp3": "https://raw.githubusercontent.com/lrusso/AngryBirds/master/resources/sounds/wood_destroyed1.mp3",
    "ice_destroy.mp3": "https://raw.githubusercontent.com/lrusso/AngryBirds/master/resources/sounds/ice_destroyed1.mp3",
    "stone_destroy.mp3": "https://raw.githubusercontent.com/lrusso/AngryBirds/master/resources/sounds/rock_destroyed1.mp3",
    "wood_collision.mp3": "https://raw.githubusercontent.com/lrusso/AngryBirds/master/resources/sounds/wood_collision1.mp3",
    "level_clear.mp3": "https://raw.githubusercontent.com/lrusso/AngryBirds/master/resources/sounds/level_cleared.mp3",
}

# Since we are failing to find direct links easily, let's create a backup plan:
# Use synthesized sounds again BUT improved, or use a few known working ones.
# Actually, let's try one more repo structure, if fails, we stick to synthesized but tweak parameters.

TARGET_DIR = "assets/sounds"
if not os.path.exists(TARGET_DIR):
    os.makedirs(TARGET_DIR)

def download(filename, url):
    try:
        print(f"Trying {url}...")
        r = requests.get(url, timeout=10)
        if r.status_code == 200:
            with open(os.path.join(TARGET_DIR, filename), 'wb') as f:
                f.write(r.content)
            print(f"Success: {filename}")
            return
        else:
            print(f"Failed: {filename} (Status {r.status_code})")
    except Exception as e:
        print(f"Error: {e}")

for filename, url in SOUNDS.items():
    download(filename, url)
