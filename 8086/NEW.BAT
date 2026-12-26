@echo off
if "%1"=="" goto usage
if exist %1.asm goto exists
if "%2"=="com" goto com
copy C:\TMPLEXE.ASM %1.asm > nul
goto done
:com
copy C:\TMPLCOM.ASM %1.asm > nul
:done
echo Created %1.asm
echo Build with ASM %1 (EXE starter) or MKCOM %1 (COM starter)
goto end
:exists
echo %1.asm already exists. Nothing was changed.
goto end
:usage
echo Usage: NEW name [com]
echo   NEW name     = EXE starter, NEW name com = COM starter
:end
