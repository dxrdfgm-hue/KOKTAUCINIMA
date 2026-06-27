@echo off
chcp 65001 > nul
echo ===================================================
echo [1/2] Жобаны жинау басталуда (Building project)...
echo ===================================================
call npm.cmd run build
if %errorlevel% neq 0 (
    echo.
    echo [ҚАТЕ] Жобаны жинау сәтсіз аяқталды (Build failed).
    pause
    exit /b %errorlevel%
)

echo.
echo ===================================================
echo [2/2] Firebase-ке жүктеу басталуда (Deploying)...
echo ===================================================
call npx.cmd firebase deploy
if %errorlevel% neq 0 (
    echo.
    echo [ҚАТЕ] Firebase-ке жүктеу сәтсіз аяқталды (Deployment failed).
    echo Firebase-ке кірмеген болсаңыз, алдымен "npx.cmd firebase login" пәрменін орындаңыз.
    pause
    exit /b %errorlevel%
)

echo.
echo ===================================================
echo [СӘТТІ] Жоба сәтті жиналып, Firebase-ке жүктелді!
echo ===================================================
pause
