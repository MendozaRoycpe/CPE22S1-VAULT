@echo off
if "%1"=="" goto usage
if not exist %1.asm goto missing
tasm /zi %1.asm
if errorlevel 1 goto fail
tlink /v %1.obj
if errorlevel 1 goto fail
echo.
echo Built %1.EXE
if "%2"=="r" %1
goto end
:usage
echo Usage: ASM name [r]
echo   name = file name without .asm, r = run after a good build
goto end
:missing
echo %1.asm was not found in this folder.
echo Type LAB to go to C:\COMPORG, or NEW %1 to create it.
goto end
:fail
echo Build failed. Fix the errors above, then run ASM %1 again.
:end
