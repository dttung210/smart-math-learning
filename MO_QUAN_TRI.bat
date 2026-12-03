@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Khoi dong Trang Quan Tri SMART MATH LEARNING...
start "" "http://127.0.0.1:8787/admin"
node "scripts\admin-server.mjs"
pause
