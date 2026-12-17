@echo off
cd /d "%~dp0"
echo Dang khoi dong FPT Study Hub tai http://localhost:5180 ...
start "" "http://localhost:5180"
node -e "import('vite').then(async ({ createServer }) => { const s = await createServer({ server: { port: 5180, host: true, strictPort: true } }); await s.listen(); s.printUrls(); })"
pause
