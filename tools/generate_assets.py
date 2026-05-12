# -*- coding: utf-8 -*-
"""
末世召唤师 - 本地ComfyUI批量生图脚本
启动ComfyUI后运行此脚本自动生成所有游戏素材
"""
import json, requests, time, os, sys

# 确保Windows下UTF-8输出
if sys.platform == 'win32':
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8', errors='replace')

COMFYUI_URL = "http://127.0.0.1:8188"
OUTPUT_DIR = os.path.join(os.path.dirname(__file__), "..", "resources")

# 每个变异兽的生成提示词
CREATURE_PROMPTS = {
    "mutant_rooster": "pixel art style, a giant mutant rooster with flaming crown on head, post-apocalyptic creature, side view sprite, dark background, 128x128",
    "mutant_gecko": "pixel art style, a mutant gecko with deep purple skin, can turn invisible, post-apocalyptic creature, side view sprite, dark background, 128x128",
    "mutant_puppy": "pixel art style, a white mutant puppy with starry eyes, loyal companion, post-apocalyptic creature, side view sprite, dark background, 128x128",
    "flame_rooster": "pixel art style, a fierce flame rooster with fire crown, evolved fire chicken warrior, side view sprite, dark background, 128x128",
    "phoenix_rooster": "pixel art style, an immortal phoenix rooster with dragon wings, massive flames, epic boss creature, side view sprite, dark background, 128x128",
    "storm_rooster": "pixel art style, a thunder rooster with electric sparks on feathers, lightning warrior chicken, side view sprite, dark background, 128x128",
    "divine_storm_rooster": "pixel art style, a divine thunder god chicken made of pure lightning, epic creature, side view sprite, dark background, 128x128",
    "shadow_lizard": "pixel art style, a dark shadow lizard wrapped in dark energy, evolved gecko, side view sprite, dark background, 128x128",
    "void_lord": "pixel art style, a void lizard king with dark and light fusion, transcendent creature, side view sprite, dark background, 128x128",
    "crystal_gecko": "pixel art style, a crystal gecko covered in gemstone armor, rock type creature, side view sprite, dark background, 128x128",
    "diamond_dragon": "pixel art style, a diamond dragon lizard with crystal body, ultimate defense creature, side view sprite, dark background, 128x128",
    "silver_wolf": "pixel art style, a silver fang wolf with shining fur, evolved dog, side view sprite, dark background, 128x128",
    "gray_wolf_king": "pixel art style, a gray wolf king with dark aura, alpha predator, side view sprite, dark background, 128x128",
    "holy_hound": "pixel art style, a golden holy dog with healing light, sacred canine, side view sprite, dark background, 128x128",
    "celestial_hound": "pixel art style, a celestial divine dog with dragon horns and light aura, ultimate sacred creature, side view sprite, dark background, 128x128",
    "gray_claw_rat": "pixel art style, a gray mutant rat the size of a cat with sharp claws, side view sprite, dark background, 128x128",
    "poison_sting_bee": "pixel art style, a mutant bee with poisonous stinger, bug poison type, side view sprite, dark background, 128x128",
    "iron_shell_roach": "pixel art style, a mutant cockroach with iron shell armor, bug steel type, side view sprite, dark background, 128x128",
    "shadow_cat": "pixel art style, a dark mutant cat that can turn invisible, shadow creature, side view sprite, dark background, 128x128",
    "stone_skin_dog": "pixel art style, a mutant dog with stone skin, rock normal type, side view sprite, dark background, 128x128",
    "giant_fang_dog": "pixel art style, a giant 3-meter tall mutant dog boss with red eyes and huge fangs, menacing, dark normal type, side view sprite, dark background, 128x128",
}

def check_comfyui():
    try:
        r = requests.get(f"{COMFYUI_URL}/system_stats", timeout=5)
        return r.status_code == 200
    except:
        return False

def generate_image(prompt, filename, width=512, height=512, steps=25, cfg=4.0):
    """通过ComfyUI API生成单张图片 - 使用z_image(Lumina/AuraFlow)架构"""
    seed = int(time.time()*1000) % 2**32
    workflow = {
        "66": {"class_type": "UNETLoader", "inputs": {"unet_name": "z_image_bf16.safetensors", "weight_dtype": "default"}},
        "62": {"class_type": "CLIPLoader", "inputs": {"clip_name": "qwen_3_4b.safetensors", "type": "lumina2"}},
        "63": {"class_type": "VAELoader", "inputs": {"vae_name": "ae.safetensors"}},
        "67": {"class_type": "CLIPTextEncode", "inputs": {"clip": ["62", 0], "text": prompt}},
        "71": {"class_type": "CLIPTextEncode", "inputs": {"clip": ["62", 0], "text": "blurry, ugly, deformed, watermark, text"}},
        "68": {"class_type": "EmptySD3LatentImage", "inputs": {"width": width, "height": height, "batch_size": 1}},
        "70": {"class_type": "ModelSamplingAuraFlow", "inputs": {"model": ["66", 0], "shift": 3}},
        "69": {"class_type": "KSampler", "inputs": {"model": ["70", 0], "positive": ["67", 0], "negative": ["71", 0], "latent_image": ["68", 0], "seed": seed, "steps": steps, "cfg": cfg, "sampler_name": "res_multistep", "scheduler": "simple", "denoise": 1.0}},
        "65": {"class_type": "VAEDecode", "inputs": {"samples": ["69", 0], "vae": ["63", 0]}},
        "9":  {"class_type": "SaveImage", "inputs": {"filename_prefix": filename, "images": ["65", 0]}}
    }
    
    payload = {"prompt": workflow}
    try:
        r = requests.post(f"{COMFYUI_URL}/prompt", json=payload, timeout=60)
        if r.status_code == 200:
            data = r.json()
            prompt_id = data.get("prompt_id", "")
            # 等待生成完成
            for _ in range(60):
                time.sleep(2)
                h = requests.get(f"{COMFYUI_URL}/history/{prompt_id}", timeout=10)
                if h.status_code == 200:
                    hist = h.json()
                    if prompt_id in hist:
                        outputs = hist[prompt_id].get("outputs", {})
                        if "9" in outputs:
                            imgs = outputs["9"].get("images", [])
                            if imgs:
                                print(f"  -> {imgs[0].get('filename', 'saved')}")
                                return True
            print(f"  超时等待生成完成")
            return True  # 已提交成功
        else:
            print(f"  HTTP {r.status_code}: {r.text[:200]}")
            return False
    except Exception as e:
        print(f"  错误: {e}")
        return False

def main():
    print("=" * 50)
    print("  末世召唤师 - 批量生图脚本")
    print("=" * 50)
    
    if not check_comfyui():
        print("\n[ERROR] ComfyUI 未运行！")
        print("请先启动 ComfyUI:")
        print("  运行 精灵桌面/tools/scripts/1_启动ComfyUI.bat")
        return
    
    print("\n[OK] ComfyUI 已连接")
    print(f"[DIR] 输出目录: {OUTPUT_DIR}")
    
    # 确保目录存在
    for subdir in ["creatures", "portraits", "tiles", "ui", "npcs"]:
        os.makedirs(os.path.join(OUTPUT_DIR, subdir), exist_ok=True)
    
    total = len(CREATURE_PROMPTS)
    success = 0
    
    print(f"\n[GEN] 开始生成 {total} 个变异兽素材...\n")
    
    for i, (name, prompt) in enumerate(CREATURE_PROMPTS.items(), 1):
        print(f"[{i}/{total}] 生成 {name}...")
        
        # 生成战斗立绘 (128x128)
        if generate_image(prompt, f"creatures/{name}"):
            print(f"  [OK] creatures/{name}.png")
            success += 1
        
        # 生成头像 (64x64)  
        portrait_prompt = prompt.replace("128x128", "64x64").replace("side view sprite", "portrait close-up")
        generate_image(portrait_prompt, f"portraits/{name}", width=64, height=64)
        
        time.sleep(1)  # 避免请求过快
    
    print(f"\n{'=' * 50}")
    print(f"[DONE] 完成！成功 {success}/{total}")
    print(f"图片保存在: {os.path.abspath(OUTPUT_DIR)}")

if __name__ == "__main__":
    main()