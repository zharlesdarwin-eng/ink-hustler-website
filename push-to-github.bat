@echo off
title Push naar GitHub - Ink Hustler Tattoo
color 0B
cd /d "%~dp0"

echo =======================================================================
echo           INK HUSTLER TATTOO - PUSH NAAR GITHUB
echo =======================================================================
echo.
echo Bestemming: https://github.com/zharlesdarwin-eng/ink-hustler-website.git
echo Branch: main
echo.
echo We overschrijven de lege README/init-bestanden op GitHub met dit project...
echo.

git push -u origin main --force

echo.
echo =======================================================================
if %ERRORLEVEL% EQU 0 (
    echo GELUKT! Alles staat nu op GitHub.
    echo Ga nu naar https://vercel.com/new om het te importeren!
) else (
    echo Er ging iets mis bij het pushen. Bekijk hierboven de foutmelding.
)
echo =======================================================================
echo.
pause
