@echo off
setlocal
cd /d "%~dp0"
title Deploy ProKuiz ke Firebase
set "PROJECT=prokuiz-aplikasi-b518a"
set "ACCOUNT=kukusanlegacy@gmail.com"
set FUNCTIONS_DISCOVERY_TIMEOUT=120
if exist "akaun-deploy.txt" set /p ACCOUNT=<"akaun-deploy.txt"

where firebase >nul 2>nul
if errorlevel 1 (
  echo [X] Firebase CLI belum dipasang. Pasang dulu: npm install -g firebase-tools
  pause & exit /b 1
)
echo ==================================================
echo   DEPLOY PROKUIZ  -  projek: %PROJECT%
echo ==================================================
echo.
echo Akaun Firebase yang sudah login di komputer ini:
call firebase login:list
echo.
set "IN="
set /p "IN=Emel untuk deploy (tekan Enter guna %ACCOUNT%): "
if not "%IN%"=="" set "ACCOUNT=%IN%"
>"akaun-deploy.txt" echo %ACCOUNT%
call firebase login:list 2>nul | findstr /i /c:"%ACCOUNT%" >nul
if errorlevel 1 (
  echo Akaun %ACCOUNT% belum login. Browser akan dibuka...
  call firebase login:add %ACCOUNT%
)

echo.
echo [1/3] Deploy laman + rules Firestore...
call firebase deploy --only hosting,firestore:rules --project %PROJECT% --account %ACCOUNT%
if errorlevel 1 goto fail

echo.
echo [2/3] Pasang pakej bayaran ToyyibPay (npm install)...
pushd functions
call npm install --no-audit --no-fund
if errorlevel 1 ( popd & goto fnfail )
popd

echo.
echo [3/3] Deploy sistem bayaran ToyyibPay (Cloud Functions)...
set TRY=0
:fn_try
set /a TRY+=1
call firebase deploy --only functions --project %PROJECT% --account %ACCOUNT%
if not errorlevel 1 goto ok
if %TRY% GEQ 3 goto fnfail
echo [!] Gagal (percubaan %TRY% daripada 3). Tunggu 75 saat dan cuba semula...
timeout /t 75 /nobreak >nul
goto fn_try

:ok
echo.
echo [OK] BERJAYA! Buka: https://prokuiz.web.app
pause & exit /b 0

:fnfail
echo.
echo [!] Laman sudah dikemas kini, TETAPI sistem bayaran ToyyibPay gagal di-deploy.
echo     Semak: (1) projek dalam pelan Blaze, (2) SET-TOYYIB-SECRET.bat sudah dijalankan sekali.
echo     Salin mesej ralat di atas dan hantar kepada Claude.
pause & exit /b 1

:fail
echo.
echo [X] DEPLOY GAGAL. Semak mesej di atas.
pause & exit /b 1
