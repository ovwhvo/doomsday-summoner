@echo off
chcp 65001 >nul
title 末世召唤师 — 批量生图脚本
echo.
echo ════════════════════════════════════════
echo   末世召唤师 — 批量生图脚本
echo ════════════════════════════════════════
echo.
echo 检测 ComfyUI 是否运行...
curl -s http://127.0.0.1:8188/system_stats >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo ❌ ComfyUI 未运行！
    echo.
    echo 请先启动 ComfyUI:
    echo   运行 精灵桌面\tools\scripts\1_启动ComfyUI.bat
    echo.
    echo 然后重新运行此脚本。
    echo.
    pause
    exit /b
)

echo ✅ ComfyUI 已连接
echo.
echo 开始生成素材...
echo.

cd /d "%~dp0.."
python tools\generate_assets.py

echo.
echo ════════════════════════════════════════
echo   完成！图片保存在 resources 目录
echo ════════════════════════════════════════
echo.
pause