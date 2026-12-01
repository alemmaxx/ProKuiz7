@echo off
setlocal
cd /d "%~dp0"
title Hantar ProKuiz ke GitHub (auto deploy)
set "REPO=https://github.com/alemmaxx/ProKuiz7.git"

where git >nul 2>nul
if errorlevel 1 (
  echo [X] Git belum dipasang. Muat turun dan pasang dulu: https://git-scm.com/download/win
  pause & exit /b 1
)

if not exist ".git" (
  echo Sediakan repo Git kali pertama...
  git init -b main
  git remote add origin %REPO%
)
git remote set-url origin %REPO%
git config user.name >nul 2>nul || git config user.name "alemmaxx"
git config user.email >nul 2>nul || git config user.email "alemmaxx@users.noreply.github.com"

rem Pastikan fail rahsia tidak pernah dihantar
for %%F in (KUNCI-PROKUIZ.txt akaun-deploy.txt SET-TOYYIB-SECRET.bat toyyip.txt API.txt functions\.env functions\.env.prokuiz-aplikasi-b518a) do git rm --cached --ignore-unmatch -q "%%F" >nul 2>nul

echo [1/3] Kumpul perubahan...
git add -A
git commit -q -m "Kemas kini ProKuiz %date% %time%"

echo [2/3] Selaraskan dengan GitHub...
git fetch origin main >nul 2>nul
if not errorlevel 1 git pull --no-edit --no-rebase --allow-unrelated-histories -X ours origin main

echo [3/3] Hantar ke GitHub (kali pertama: browser akan minta log masuk GitHub)...
git push -u origin main
if errorlevel 1 (
  echo.
  echo [X] Gagal hantar ke GitHub. Salin mesej di atas dan hantar kepada Claude.
  pause & exit /b 1
)
echo.
echo [OK] Siap! GitHub akan deploy sendiri dalam 1-2 minit.
echo      Semak: https://github.com/alemmaxx/ProKuiz7/actions
echo      Laman: https://prokuiz.web.app
pause
