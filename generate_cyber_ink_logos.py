# -*- coding: utf-8 -*-
import requests
import os
import time

API_KEY = "sk-4cb2006b604143999437db93eb1cd885"
BASE_URL = "https://dashscope.aliyuncs.com/api/v1"

def submit_task(prompt, size="1024*1024"):
    url = f"{BASE_URL}/services/aigc/text2image/image-synthesis"
    headers = {
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json",
        "X-DashScope-Async": "enable"
    }
    payload = {
        "model": "wanx-v1",
        "input": {"prompt": prompt},
        "parameters": {"size": size, "n": 1}
    }
    
    try:
        response = requests.post(url, headers=headers, json=payload, timeout=30)
        response.raise_for_status()
        result = response.json()
        if "output" in result and "task_id" in result["output"]:
            return result["output"]["task_id"]
        return None
    except Exception as e:
        print(f"Submit error: {e}")
        return None

def check_task_status(task_id):
    url = f"{BASE_URL}/tasks/{task_id}"
    headers = {"Authorization": f"Bearer {API_KEY}"}
    try:
        response = requests.get(url, headers=headers, timeout=30)
        response.raise_for_status()
        return response.json()
    except Exception as e:
        print(f"Check error: {e}")
        return None

def download_image(url, filepath):
    try:
        response = requests.get(url, timeout=30)
        response.raise_for_status()
        with open(filepath, "wb") as f:
            f.write(response.content)
        return True
    except Exception as e:
        print(f"Download error: {e}")
        return False

def generate_logo(prompt, filename, size="1024*1024", max_wait=300):
    print(f"\nGenerating: {filename}")
    print("-" * 50)
    
    task_id = submit_task(prompt, size)
    if not task_id:
        print("Failed to submit task")
        return None
    
    print(f"Task ID: {task_id}")
    
    start_time = time.time()
    while time.time() - start_time < max_wait:
        time.sleep(2)
        result = check_task_status(task_id)
        if not result:
            continue
        
        status = result.get("output", {}).get("task_status", "UNKNOWN")
        print(f"Status: {status}")
        
        if status == "SUCCEEDED":
            results = result.get("output", {}).get("results", [])
            if results and len(results) > 0:
                image_url = results[0].get("url")
                if image_url:
                    filepath = f"generated/{filename}"
                    if download_image(image_url, filepath):
                        print(f"Saved: {filepath}")
                        return filepath
            print("No image URL")
            return None
        elif status in ["FAILED", "CANCELLED"]:
            print(f"Task failed")
            return None
    
    print("Timeout")
    return None

def main():
    print("=" * 60)
    print("犀燃 Cyber-Ink Logo Collection")
    print("赛博朋克 + 未来风 + 中国水墨")
    print("=" * 60)
    
    designs = [
        # 1. 赛博水墨犀牛
        ("Cyberpunk meets Chinese ink painting logo for Xiran. "
         "A powerful rhinoceros composed of neon circuit lines and flowing ink strokes. "
         "The rhino's horn glows with electric blue and magenta neon light. "
         "Traditional Chinese ink wash background with digital glitch effects. "
         "Color: Electric cyan, hot magenta, ink black, gold accents. "
         "Style: Futuristic oriental, high contrast, glowing elements. "
         "Professional tech company logo, suitable for dark mode.",
         "xiran_cyber_ink_rhino.png"),
        
        # 2. 数字山水火焰
        ("Futuristic Chinese landscape logo with cyber elements for Xiran. "
         "Layered mountains formed by cascading digital data streams and code. "
         "A flame rising from the peak made of holographic light and ink splashes. "
         "Binary rain falling like traditional Chinese mist. "
         "Neon grid lines overlaying ink wash mountains. "
         "Color: Deep space blue, neon orange flame, holographic purple, ink black. "
         "Synthwave meets Song dynasty painting aesthetics.",
         "xiran_cyber_mountain.png"),
        
        # 3. 犀角光剑水墨
        ("Minimalist cyber-ink logo featuring a rhinoceros horn as a lightsaber. "
         "The horn emits a blade of light composed of flowing Chinese calligraphy strokes. "
         "Neon energy pulses through traditional ink brush patterns. "
         "Dark void background with subtle digital matrix rain. "
         "Color: Amber gold horn, cyan light blade, magenta energy traces, deep black. "
         "Clean geometric composition, Star Wars meets Chinese philosophy.",
         "xiran_horn_blade.png"),
        
        # 4. 全息水墨犀牛头像
        ("Holographic rhinoceros portrait logo with Chinese ink aesthetics. "
         "The rhino face constructed from translucent geometric polygons. "
         "Flowing ink trails mixed with fiber optic light lines. "
         "Holographic glitch effects creating the impression of movement. "
         "Traditional Chinese seal stamp elements integrated as circuit nodes. "
         "Color: Iridescent holographic, traditional ink grays, electric blue highlights. "
         "Sci-fi oriental fusion, suitable for tech startup.",
         "xiran_holo_rhino.png"),
        
        # 5. 赛博燃烧犀角
        ("Abstract cyber-ink logo of a burning rhinoceros horn. "
         "The horn dissolves into pixels and ink droplets at the burning tip. "
         "Flames composed of digital data streams and traditional fire painting techniques. "
         "Background features a digital tai chi symbol made of glowing circuits. "
         "Cyberpunk neon signs reflected in dark water below. "
         "Color: Burning orange, electric pink, deep navy, gold, cyan highlights. "
         "Dynamic composition suggesting transformation and illumination.",
         "xiran_burning_horn.png"),
        
        # 6. 机甲犀燃
        ("Mecha-rhinoceros logo combining Gundam aesthetics with Chinese ink painting. "
         "A robotic rhino with armor plates resembling traditional Chinese bronze vessels. "
         "Neon energy lines running through the mechanical joints like acupuncture meridians. "
         "The horn is a plasma cannon emitting ink-fire. "
         "Background: Digital scroll with flowing code as calligraphy. "
         "Color: Gunmetal gray, bronze patina, neon teal, magma orange. "
         "Anime mecha meets ancient Chinese artifact style.",
         "xiran_mecha_rhino.png"),
        
        # 7. 量子水墨犀
        ("Quantum physics inspired rhino logo with Chinese ink aesthetics. "
         "The rhino form exists in multiple states, shown as overlapping ink layers. "
         "Particle effects and wave patterns flow around the figure. "
         "Schrödinger's cat concept but with a rhino, both present and absent. "
         "Glowing quantum circuits forming the outline. "
         "Color: Quantum blue, superposition purple, observation orange, void black. "
         "Scientific mysticism meets Eastern philosophy.",
         "xiran_quantum_rhino.png"),
        
        # 8. 霓虹 Zen 犀
        ("Zen Buddhism meets cyberpunk logo for Xiran. "
         "A meditating rhinoceros composed of neon lines and empty ink space. "
         "The negative space forms a glowing enso circle (Zen brush stroke). "
         "Cherry blossom petals falling as digital pixels. "
         "Background: Rising sun with circuit board patterns. "
         "Color: Neon pink, zen white, electric blue, sunrise orange. "
         "Peaceful yet futuristic, minimalist composition.",
         "xiran_zen_neon.png"),
    ]
    
    for prompt, filename in designs:
        generate_logo(prompt, filename)
    
    print("\n" + "=" * 60)
    print("All Cyber-Ink logos completed!")
    print("=" * 60)

if __name__ == "__main__":
    main()
