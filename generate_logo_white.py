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
    print("犀燃 Logo - 白背景/透明背景版本")
    print("=" * 60)
    
    designs = [
        # 1. 主Logo - 白背景版本
        ("A minimalist logo for Xiran (犀燃) algorithm learning platform on pure white background. "
         "A stylized rhinoceros horn transforming into an elegant flame. "
         "The horn curves upward with geometric precision, flame at tip. "
         "Clean lines, modern vector style. "
         "Color: Warm amber gold (#D97706) gradient to flame orange (#F59E0B). "
         "Pure white background (#FFFFFF), no shadows, no gradients in background. "
         "Professional tech startup logo, simple and memorable.",
         "xiran_logo_white_bg.png"),
        
        # 2. 主Logo - 透明/无背景风格（浅色线条版）
        ("An outline logo for Xiran (犀燃) on transparent/white background. "
         "A rhinoceros horn outline formed by a single continuous flowing line. "
         "The line starts thick at base, curves elegantly, ends in flame shape. "
         "Minimalist line art style, like a modern Chinese seal stamp. "
         "Color: Single color outline in deep amber (#B45309) on pure white. "
         "No fill, just clean outline strokes. "
         "Elegant, timeless, suitable for any background.",
         "xiran_logo_line_art.png"),
        
        # 3. 圆形Logo版本（适合头像）
        ("A circular logo icon for Xiran (犀燃) on white background. "
         "Circular badge design containing a stylized rhino head profile facing right. "
         "The horn extends slightly beyond the circle boundary. "
         "Clean geometric style, flat design. "
         "Color: Amber gold (#F59E0B) icon on white background. "
         "Simple, recognizable at small sizes, app icon ready.",
         "xiran_logo_circle.png"),
        
        # 4. 文字+图形组合Logo
        ("A horizontal logo lockup for Xiran algorithm platform on white background. "
         "Left side: A stylized flame-horn icon in amber gold. "
         "Right side: Chinese characters in modern geometric Chinese font. "
         "The icon and text are aligned horizontally with perfect spacing. "
         "Color: Amber gold on pure white. "
         "Clean, professional, balanced composition. "
         "Suitable for website header and business cards.",
         "xiran_logo_horizontal.png"),
    ]
    
    for prompt, filename in designs:
        generate_logo(prompt, filename)
    
    print("\n" + "=" * 60)
    print("White background logos completed!")
    print("=" * 60)

if __name__ == "__main__":
    main()
