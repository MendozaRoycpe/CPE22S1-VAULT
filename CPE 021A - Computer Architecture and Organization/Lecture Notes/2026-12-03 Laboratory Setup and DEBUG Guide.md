---
type: lecture
course: CPE 021A
topic: Laboratory setup (TASM, DOSBox) and DEBUG
date: 2026-12-03
tags: [cpe021a, laboratory, assembly, debug, 8086]
---
# Laboratory Setup and DEBUG Guide

Sources: Laboratory Guide PDF and "Overview of a Guide to DEBUG" (prepared by Roman M. Richard from *A Guide to Debug* by Daniel B. Sedory, 2017). For TIP Quezon City students only; do not redistribute.

Course: [[CPE 021A Index]]

## Required Software
| Tool | Purpose |
|---|---|
| DOSBox | Runs DOS programs on modern Windows |
| TASM (Turbo Assembler) | Assembler by Borland, released 1989. 16-bit program that produces 16- and 32-bit x86 code, not 64-bit. Last version 5.4 (files dated 1996) |
| DEBUG (debug.exe) | Debugger for 8086 assembly |
| Alternatives for practice | WinDbg Preview, GUI Turbo Assembler, Emu8086 |

Simulation tools in the syllabus: Tinkercad (breadboard/Arduino), CircuitVerse (logic circuits), Circuit Diagram or Schematics (schematics).

## Setup Steps
1. Download and install DOSBox, TASM and DEBUG.
2. Extract the TASM folder and move it to your chosen drive. The drive must match the one in the DOSBox configuration.
3. Move `debug.exe` into the TASM folder.
4. In the DOSBox installation folder (Program Files x86), run `options.bat`. It opens the configuration in Notepad.
5. At the end of the file add: `mount c c://tasm`
6. Run DOSBox. The TASM folder is mounted automatically.

## 8086 Registers
- 16-bit general-purpose registers and 16-bit segment registers; addresses use the **segment:offset** scheme (only certain combinations are valid)
- Flags register display: OV/NV overflow, DN/UP direction, EI/DI interrupts, NG/PL sign, ZR/NZ zero, AC/NA auxiliary carry, PE/PO parity, CY/NC carry

## Carry vs Overflow
| | Carry flag | Overflow flag |
|---|---|---|
| Use for | Unsigned arithmetic | Signed arithmetic |
| Set when | Carry out of the leftmost bit, or a borrow into it on subtraction | Two same-sign operands give a result with the opposite sign |
| Examples (4-bit) | 1111 + 0001 = 0000 (set); 0000 - 0001 = 1111 (set) | 0100 + 0100 = 1000 (set); 1000 + 1000 = 0000 (set) |
| Not set | 0111 + 0001 = 1000 | 0110 + 1001 = 1111; 1100 + 1100 = 1000 |

In unsigned arithmetic the overflow flag tells you nothing useful; in signed arithmetic the carry flag tells you nothing useful. Source: Ian D. Allen, "The Carry and Overflow Flag in Binary Arithmetic".

## DEBUG Commands
Type `?` in DEBUG for the list. Parameters in [brackets] are optional. Numbers are hexadecimal only.

| Cmd | Purpose | Syntax | Example |
|---|---|---|---|
| H | Sum and difference of two hex values | H value1 value2 | `-h aaa 531` |
| D | Display memory | D [range] or D [address] [length] | `-d 100 130` |
| S | Search a range for a pattern | S range list | `-s 0:0 dff 'A20'` |
| C | Compare two memory blocks | C range address | `-c 140 148 340` |
| F | Fill a range with a repeating value | F range list | `-f 100 ffff 0` |
| E | Enter data or instructions | E address [list] | `-e ffcb d2` |
| A | Assemble code from CS:0100 | A [address] | `-a 100` |
| U | Disassemble to 8086 | U [range] | `-u 126 12F` |
| G | Run a program, set breakpoints | G [=address] [address] | `-g =100 12F` |
| R | Show or set registers | R [register] | `-r`, `-rcx`, `-rf` |
| T | Trace one instruction at a time | T [=address] [number] | `-t =205 7` |
| P | Like T, but runs whole CALL, LOOP, REP, INT | P [=address] [number] | |
| M | Copy a range to a new address | M range address | `-m 7c00 7dff 600` |
| L | Load disk sectors into memory | L [address] [drive] [firstsector] [number] | `-l 100 2 0 1` |
| N | Name a file to load | N [pathname] [arglist] | |
| W | Write to disk | W [address] [drive] [firstsector] [number] | |
| I / O | Port input / output (emulated, not reliable) | I port, O byte | |

**Sample program (hello message):** `a 100`, then `jmp 126`, `db 0d,0a,"This is my first DEBUG program!"`, `db 0d,0a,"$"`, `mov ah,9`, `mov dx,102`, `int 21`, `mov ah,0`, `int 21`. Run with `g =100 12F`.

## Persons, Dates, and Events
| Person | Date | What happened |
|---|---|---|
| Borland | 1989 | Published Turbo Assembler (TASM) |
| Daniel B. Sedory | 2017 | Wrote *A Guide to Debug*, the source of the overview |
| Engr. Roman M. Richard | To be confirmed | Prepared the DEBUG overview for CPE021 students |
| Ian D. Allen | Not stated | Wrote the carry and overflow flag article |

## Summary
1. Labs use DOSBox with TASM and DEBUG, set up by mounting the TASM folder.
2. DEBUG commands (A, U, G, T, R, D, E) assemble, inspect, run and step 8086 code.
3. Carry flags unsigned errors; overflow flags signed errors.
