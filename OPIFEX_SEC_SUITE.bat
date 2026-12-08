@echo off
chcp 65001 >nul 2>&1
title OPİFEX SEC SUITE
node "%~dp0opifex.js" %*
pause
