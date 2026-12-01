@echo off
cd /d "%~dp0"
title Deploy ProKuiz (auto)
set "ACCOUNT=kukusanlegacy@gmail.com"
set "PROJECT=prokuiz-aplikasi-b518a"
echo === %date% %time% === > deploy-log.txt
call firebase login:list >> deploy-log.txt 2>&1
call firebase login:list 2>nul | findstr /i /c:"%ACCOUNT%" >nul
if errorlevel 1 call firebase login:add %ACCOUNT%
echo Deploying... sila tunggu
call firebase deploy --only hosting,firestore:rules --project %PROJECT% --account %ACCOUNT% --non-interactive >> deploy-log.txt 2>&1
echo EXIT=%errorlevel% >> deploy-log.txt
type deploy-log.txt
timeout /t 120
