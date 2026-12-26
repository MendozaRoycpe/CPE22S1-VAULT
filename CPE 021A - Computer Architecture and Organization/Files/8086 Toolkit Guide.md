---
type: guide
course: CPE 021A
topic: 8086 folder toolkit for DOSBox, TASM and DEBUG
date: 2026-12-26
tags: [cpe021a, laboratory, assembly, dosbox, tasm, debug]
---
# 8086 Toolkit Guide

Course: [[CPE 021A Index]] | Setup background: [[2026-12-03 Laboratory Setup and DEBUG Guide]]

The `8086` folder at the repo root holds DEBUG (`DEBUG.COM`) and the GUI Turbo Assembler package (`TASM.EXE`, `TLINK.EXE`, `TD.EXE` in `GUI Turbo Assembler\BIN`). The files added on 2026-12-26 start DOSBox with everything mounted and give short commands for the steps the activities use.

## Start it
1. Install DOSBox if it is not installed (the lab guide uses the Windows version).
2. Double-click `8086\Start DOSBox (Windows).bat`.
3. If it says DOSBox was not found, put the full path of `DOSBox.exe` on the first line of `8086\dosbox-path.txt` and run it again.
4. Type `CHECK` once. It builds and runs a small program, so you know TASM, TLINK and the run step work on your machine.

The launcher does not touch your DOSBox `options.bat` configuration. It writes a temporary config at start, so you no longer need the line `mount c c://tasm`.

| Drive | Points to | Why |
|---|---|---|
| C: | the `8086` folder | `DEBUG.COM` and the command files are here; same idea as your old `mount c c://tasm` |
| D: | `8086\GUI Turbo Assembler` | TASM, TLINK and TD are in `D:\BIN`, which is on the path |
| Start folder | `C:\COMPORG` | the activities save programs here (`N c:\CompOrg\Prog1.com`); it is created automatically and lives at `8086\COMPORG` |

## Commands (type at the DOSBox prompt)
| Command | What it does | Example |
|---|---|---|
| `LAB` | go to `C:\COMPORG` | `LAB` |
| `NEW name [com]` | create `name.asm` from a starter file | `NEW sum` |
| `ASM name [r]` | `tasm /zi` then `tlink /v`, giving `name.EXE`; `r` runs it | `ASM sum r` |
| `MKCOM name [r]` | `tasm` then `tlink /t`, giving `name.COM` | `MKCOM sum r` |
| `DBG [file]` | start DEBUG in `C:\COMPORG` | `DBG Prog1.com` |
| `DSCRIPT file` | feed a text file of DEBUG commands to DEBUG | `DSCRIPT C:\SAMPLEB.TXT` |
| `TDBG name` | open `name.EXE` in Turbo Debugger | `TDBG sum` |
| `CLEAN` | delete `.OBJ`, `.MAP`, `.LST` in the current folder | `CLEAN` |
| `CMDS` | show the command list | `CMDS` |
| `CHECK` | test the tools | `CHECK` |

## DEBUG commands used in Activities 1.1 and 2
Numbers are hexadecimal. Run `DBG`, then type at the `-` prompt.

| Command | Purpose | Activity example |
|---|---|---|
| `?` | list the commands | `-?` |
| `E addr [bytes]` | enter data in memory | `-E CS:100 "Welcome to Assembly Programming!"` |
| `D [range]` | display memory | `-D 100` then `-D 110 11F` |
| `A [addr]` | assemble instructions | `-A 100` |
| `U [range]` | unassemble | `-U 100 11E` |
| `G [=a] [b]` | run to an address | `-G 11E` |
| `T [=a] [n]` | trace instructions | `-T` |
| `R` / `R reg` / `R F` | registers, one register, flags | `-R AX` then `:1234` |
| `H a b` | sum and difference | `-H 0120 0100` gives `0220 0020` |
| `N path` | name the file to save | `-N c:\CompOrg\Prog1.com` |
| `W` | write the file (set `CX` to the size first) | `-R CX` then `:0020`, then `-W` |
| `Q` | quit DEBUG | `-Q` |

To replay Activity 1.1 Sample Problem B in one go, type `DSCRIPT C:\SAMPLEB.TXT`.

## Files added to the `8086` folder
`Start DOSBox (Windows).bat`, `dosbox-8086.conf`, `ASM.BAT`, `MKCOM.BAT`, `NEW.BAT`, `DBG.BAT`, `DSCRIPT.BAT`, `TDBG.BAT`, `LAB.BAT`, `CLEAN.BAT`, `CMDS.BAT`, `CMDS.TXT`, `CHECK.BAT`, `TMPLEXE.ASM`, `TMPLCOM.ASM`, `SAMPLEB.TXT`. Existing files were not changed. Build output (`.OBJ`, `.MAP`, `.LST`) in `COMPORG` is ignored by git; your `.ASM`, `.EXE` and `.COM` files are not.

> [!warning] Not tested on your machine
> DOSBox and the Borland tools could not be run in the workspace where this was written. The batch files follow the standard `tasm`, `tlink`, `debug` usage from the activities. `TLINK.EXE` and `TD.EXE` are Borland DPMI programs; they need the `RTM.EXE` and `DPMI16BI.OVL` files that already sit in `D:\BIN`. If `CHECK` shows an error, send me the exact text.
