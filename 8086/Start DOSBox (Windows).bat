@echo off
setlocal
rem Starts DOSBox with this folder as C: and the Turbo Assembler folder as D:
set "HERE=%~dp0"
if "%HERE:~-1%"=="\" set "HERE=%HERE:~0,-1%"
set "PF86=%ProgramFiles(x86)%"
set "PF64=%ProgramFiles%"
set "DOSBOX="
if exist "%HERE%\dosbox-path.txt" set /p DOSBOX=<"%HERE%\dosbox-path.txt"
if defined DOSBOX if not exist "%DOSBOX%" set "DOSBOX="
if not defined DOSBOX for %%P in ("%PF86%\DOSBox-0.74-3\DOSBox.exe" "%PF86%\DOSBox-0.74-2\DOSBox.exe" "%PF86%\DOSBox-0.74\DOSBox.exe" "%PF86%\DOSBox\DOSBox.exe" "%PF64%\DOSBox-0.74-3\DOSBox.exe" "%PF64%\DOSBox-staging\dosbox.exe" "%PF64%\DOSBox\DOSBox.exe") do if exist "%%~P" if not defined DOSBOX set "DOSBOX=%%~P"
if not defined DOSBOX for /f "delims=" %%X in ('where dosbox.exe 2^>nul') do if not defined DOSBOX set "DOSBOX=%%X"
if not defined DOSBOX goto nodosbox

set "AUTO=%TEMP%\dosbox-8086-autoexec.conf"
> "%AUTO%" echo [autoexec]
>> "%AUTO%" echo @echo off
>> "%AUTO%" echo mount c "%HERE%"
>> "%AUTO%" echo mount d "%HERE%\GUI Turbo Assembler"
>> "%AUTO%" echo c:
>> "%AUTO%" echo set PATH=Z:\;C:\;D:\BIN
>> "%AUTO%" echo mkdir C:\COMPORG ^> nul
>> "%AUTO%" echo cd C:\COMPORG
>> "%AUTO%" echo cls
>> "%AUTO%" echo echo 8086 lab ready. C: is the 8086 folder, D: is the Turbo Assembler folder.
>> "%AUTO%" echo echo Work folder: C:\COMPORG. Type CMDS for the command list, CHECK to test the tools.
>> "%AUTO%" echo echo.

start "" "%DOSBOX%" -conf "%HERE%\dosbox-8086.conf" -conf "%AUTO%" -noconsole
goto end

:nodosbox
echo DOSBox was not found.
echo Install DOSBox, or put the full path to DOSBox.exe on the first line of
echo   %HERE%\dosbox-path.txt
echo and run this file again.
pause
:end
endlocal
