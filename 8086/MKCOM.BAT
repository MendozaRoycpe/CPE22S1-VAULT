@echo off
if "%1"=="" goto usage
if not exist %1.asm goto missing
tasm /zi %1.asm
if errorlevel 1 goto fail
tlink /t %1.obj
if errorlevel 1 goto fail
echo.
echo Built %1.COM
if "%2"=="r" %1
goto end
:usage
echo Usage: MKCOM name [r]
echo   Builds a .COM program. The source must use .MODEL TINY and ORG 100h.
goto end
:missing
echo %1.asm was not found in this folder.
echo Type NEW %1 com to create a .COM starter file.
goto end
:fail
echo Build failed. Fix the errors above, then run MKCOM %1 again.
:end
