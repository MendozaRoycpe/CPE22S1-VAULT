---
type: lecture
course: CPE 021A
topic: Architecture vs Organization, Structure and Function
date: 2026-12-03
tags: [cpe021a, lecture, introduction]
---
# Architecture vs Organization, Structure and Function

> [!info] Source
> Course materials posted for CPE 021A: "Organization and Architecture", "Structure and Function" (Stallings, *Computer Organization and Architecture*), and the 01_Introduction slides. The date in the filename is the day the materials were received; rename if the class date differs.

Course: [[CPE 021A Index]] | Next: [[2026-12-03 Computer Structure and Examples]]

## Key Concepts
| Term | Definition | Example |
|---|---|---|
| Computer architecture | Attributes visible to the programmer: instruction set, data representation bits, I/O mechanisms, addressing techniques. High-level design issues | Is there a multiply instruction? |
| Computer organization | How the architecture is implemented: control signals, interfaces, memory technology. Low-level design issues | Hardware multiply unit, or repeated addition? |
| Hierarchical system | Interrelated subsystems, each hierarchical in turn, down to an elementary level | Computer > CPU > ALU |
| Structure | The way components are interrelated | CPU connected to memory and I/O |
| Function | The operation of each component as part of the structure | ALU performs arithmetic |
| Peripheral | Device directly connected to the computer for I/O | Keyboard, disk |
| Data communications | Data moved over longer distances to or from a remote device | Network transfer |

## Architecture vs Organization
| Computer Architecture | Computer Organization |
|---|---|
| How hardware components are connected to form a system | Structure and behaviour of the system as seen by the user |
| Interface between hardware and software | Deals with the components of a connection in a system |
| Programmer views it as instructions, addressing modes, registers | Expresses the realization of the architecture |
| Considered first in design | Done on the basis of the architecture |
| High-level design issues | Low-level design issues |
| Logic: instruction sets, addressing modes, data types, cache optimization | Physical components: circuit design, adders, signals, peripherals |

Families share one architecture but differ in organization: all Intel x86 processors share the same basic architecture, and so do the IBM System/370 models. This gives code compatibility, at least backwards.

## Four Basic Functions
1. **Data processing:** only a few fundamental types of processing
2. **Data storage:** short-term (data being worked on) and long-term (files)
3. **Data movement:** I/O when the device is directly connected; data communications over longer distances
4. **Control:** the control unit manages resources and orchestrates the parts in response to instructions

Computer structure is shaped very little by the function performed, because computers are general-purpose: specialization happens at programming time, not design time.

## Top-Level Structure
| Component | Role |
|---|---|
| CPU | Controls operation and performs data processing |
| Main memory | Stores data |
| I/O | Moves data between the computer and its environment |
| System interconnection | Communication among CPU, memory and I/O, e.g. the system bus |

CPU parts: control unit, ALU, registers, CPU interconnection. Control unit parts (slides): sequencing logic, control unit registers and decoders, control memory.

## Persons, Dates, and Events
| Person | Date | What happened |
|---|---|---|
| William Stallings | Textbook edition cited: 8th (slides), 10th (Chapter 1 PDF) | Author of *Computer Organization and Architecture*, source of these lessons |
| Intel | Not stated | x86 family shares one architecture |
| IBM | Not stated | System/370 family shares one architecture |
| Engr. Leah Belaya | To be confirmed | Class instructor for CPE 021A (the syllabus names Engr. Roman M. Richard) |

## Summary
1. Architecture is what the programmer sees; organization is how it is built.
2. A computer does four things: process, store, move data, and control.
3. Complex systems are understood level by level, each with structure and function.
