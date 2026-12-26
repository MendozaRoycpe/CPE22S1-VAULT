@echo off
if "%1"=="" goto usage
C:\DEBUG.COM < %1
goto end
:usage
echo Usage: DSCRIPT file
echo   Feeds a text file of DEBUG commands to DEBUG, e.g. DSCRIPT C:\SAMPLEB.TXT
:end
