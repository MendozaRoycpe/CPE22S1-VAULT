@echo off
c:
mkdir C:\COMPORG > nul
cd C:\COMPORG
echo Checking the tools...
if not exist C:\DEBUG.COM echo MISSING C:\DEBUG.COM
if not exist D:\BIN\TASM.EXE echo MISSING D:\BIN\TASM.EXE
if not exist D:\BIN\TLINK.EXE echo MISSING D:\BIN\TLINK.EXE
if not exist D:\BIN\TD.EXE echo MISSING D:\BIN\TD.EXE
copy C:\TMPLEXE.ASM CHECK1.ASM > nul
call ASM CHECK1 r
del CHECK1.*
echo.
echo If you saw Hello, 8086! above, TASM, TLINK and the run step all work.
