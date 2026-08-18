@echo off
cd /d "%~dp0"
echo Starting BurLunch LAN server...
node scripts\serve-lan.js
pause
