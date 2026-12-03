---
type: lecture
course: CPE 021A
topic: Single-processor, multicore, motherboard, and real examples
date: 2026-12-03
tags: [cpe021a, lecture, structure, multicore]
---
# Computer Structure: Single-Processor, Multicore, Motherboard

Course: [[CPE 021A Index]] | Previous: [[2026-12-03 Architecture vs Organization and Function]] | Next: [[2026-12-03 Computer History and the IAS Computer]]

## Key Concepts
| Term | Definition |
|---|---|
| CPU | Portion of a computer that fetches and executes instructions: ALU, control unit, registers |
| Core | An individual processing unit on a processor chip; may equal a CPU on a single-CPU system. Specialized units (e.g. vector/matrix) are also called cores |
| Processor | A physical piece of silicon containing one or more cores. More than one core = multicore processor |
| Multicore computer | Multiple processors on a single chip |
| Cache memory | Layers of memory between the processor and main memory |
| PCB | Rigid, flat board that holds and interconnects chips; typically 2 to 10 layers joined by etched copper pathways |
| Motherboard (system board) | The main PCB of a computer. Smaller boards that plug into slots are expansion boards |
| Chip | A single piece of semiconducting material (typically silicon) with circuits and logic gates fabricated on it; the product is an integrated circuit |

## Core Structure
| Part | Role |
|---|---|
| Instruction logic | Fetches instructions and decodes them to find the operation and operand locations |
| ALU | Performs the operation specified by an instruction |
| Load/store logic | Manages data transfer to and from main memory via cache |
| L1 cache | Split into instruction cache (I-cache) and data cache |
| L2 cache | Part of the core on typical chips; usually split, sometimes one combined cache |

## Example 1: Dual Quad-Core Xeon Motherboard
| Element | Purpose |
|---|---|
| Processor sockets | Two Intel quad-core Xeon chips |
| PCI-Express slots | High-end display adapter and peripherals |
| Ethernet controller and ports | Network connection |
| USB sockets | Peripherals |
| SATA sockets | Disk memory |
| DDR interfaces | Main memory chips |
| Intel 3420 chipset | I/O controller for direct memory access between peripherals and main memory |

## Example 2: IBM zEnterprise EC12 Processor Chip
- 2.75 billion transistors, **six cores**
- Two large **L3 cache** areas shared by all six cores
- L3 control logic: traffic between L3, cores and the outside
- Storage control (SC) logic between cores and L3
- Memory controller (MC): access to external memory
- GX I/O bus: interface to the channel adapters for I/O

**Inside one core**
| Unit | Function |
|---|---|
| ISU (instruction sequence unit) | Sets the execution order (superscalar architecture) |
| IFU (instruction fetch unit) | Fetches instructions |
| IDU (instruction decode unit) | Parses and decodes z/Architecture opcodes |
| LSU (load-store unit) | Holds the 96-kB L1 data cache; manages data between L2 and execution units |
| XU (translation unit) | Translates logical to physical addresses; holds the TLB |
| FXU (fixed-point unit) | Fixed-point arithmetic |
| BFU (binary floating-point unit) | Binary and hex floating-point; fixed-point multiplication |
| DFU (decimal floating-point unit) | Fixed- and floating-point on decimal digits |
| RU (recovery unit) | Keeps a copy of full system state; handles hardware fault recovery |
| COP (co-processor) | Data compression and encryption per core |
| I-cache | 64-kB L1 instruction cache, lets the IFU prefetch |
| L2 control | Manages traffic through the two L2 caches |
| Data-L2 / Instr-L2 | 1-MB L2 data cache / 1-MB L2 instruction cache |

## Persons, Dates, and Events
| Person or organization | Date | What happened |
|---|---|---|
| Intel | Not stated | Xeon quad-core processors, 3420 chipset |
| IBM | Not stated | zEnterprise EC12 mainframe processor chip, 2.75 billion transistors |
| Instructor: Engr. Roman M. Richard | To be confirmed | Course instructor |

## Summary
1. A processor chip holds one or more cores; each core has instruction logic, ALU, load/store logic and L1/L2 cache.
2. A motherboard connects only a few chips; each chip holds thousands to hundreds of millions of transistors.
3. Real chips are studied top-down: motherboard, then processor chip, then one core.
