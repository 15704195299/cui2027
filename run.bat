@echo off
chcp 65001 >nul
title CuiYiWen - Project Launcher
echo ============================================
echo   崔溢文（24001010122）项目启动器
echo ============================================
echo.
echo [1/3] 正在启动后端服务...
start "cui-backend" cmd /k "cd /d "%~dp0backend" && node index.js"
echo [2/3] 等待服务就绪...
timeout /t 3 /nobreak >nul
echo [3/3] 正在打开浏览器...
start http://localhost:9122
echo.
echo 启动完成！浏览器即将打开 http://localhost:9122
echo 本窗口可关闭，后端服务在新窗口中运行。
echo.
pause
