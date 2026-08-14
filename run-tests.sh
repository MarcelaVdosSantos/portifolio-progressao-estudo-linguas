#!/bin/bash

echo "========================================"
echo "Instalando dependencias de teste..."
echo "========================================"
npm install --save-dev mocha chai supertest

echo ""
echo "========================================"
echo "Executando testes..."
echo "========================================"
npm test

echo ""
echo "========================================"
echo "Testes concluidos!"
echo "========================================"
