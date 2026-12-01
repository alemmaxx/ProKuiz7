@echo off
cd /d "%~dp0.."
echo === Langkah 1/3: pasang Playwright ===
call npm i -D playwright
echo === Langkah 2/3: pasang pelayar Chromium ===
call npx playwright install chromium
echo === Langkah 3/3: tangkap skrin game 3D (ambil beberapa minit) ===
node tools/capture.mjs https://prokuiz.web.app
echo.
echo Siap. Sekarang deploy semula hosting.
pause
