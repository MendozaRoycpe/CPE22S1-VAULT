@echo off
if "%1"=="" goto usage
td %1
goto end
:usage
echo Usage: TDBG name
echo   Opens name.EXE in Turbo Debugger. Build it first with ASM name.
:end
