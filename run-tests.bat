@echo off
echo ========================================
echo Instalando dependencias de teste...
echo ========================================
call npm install --save-dev mocha chai supertest
echo.
echo ========================================
echo Executando testes...
echo ========================================
call npm test
echo.
echo ========================================
echo Testes concluidos!
echo ========================================
pause
