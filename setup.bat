@echo off
cd /d "%~dp0"
if not exist .env.local copy .env.example .env.local
echo Installing packages...
call npm install
echo Seeding database (plans, wallets, admin)...
call npm run seed
if exist .next rmdir /s /q .next
echo Starting NobleVest on http://localhost:3000
call npm run dev
