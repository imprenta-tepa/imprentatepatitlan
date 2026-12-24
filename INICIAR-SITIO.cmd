@echo off
title Quad Print - Vista Local
echo Iniciando vista previa local de Quad Print...
start "" http://localhost:4173/
node "%~dp0servidor-local.mjs"
pause
