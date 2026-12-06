@echo off
chcp 65001 >nul
title TruthLens Optional Backend Proxy
REM Fill in your own API Key below (Zhipu GLM-4V-Flash or Google Gemini)
REM set OPENAI_API_KEY=YOUR_ZHIPU_API_KEY_HERE
REM set OPENAI_BASE_URL=https://open.bigmodel.cn/api/paas/v4
REM set OPENAI_MODEL=glm-4v-flash
REM set GEMINI_API_KEY=YOUR_GEMINI_API_KEY_HERE
node "%~dp0server.js"
pause
