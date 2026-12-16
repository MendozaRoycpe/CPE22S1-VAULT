---
type: lecture
course: CPE 021A
topic: Computer generations and the IAS computer
date: 2026-12-03
tags: [cpe021a, lecture, history, ias, von-neumann]
---
# A Brief History of Computers and the IAS Computer

Course: [[CPE 021A Index]] | Previous: [[2026-12-03 Computer Structure and Examples]]

## Generations
| Generation | Approx. dates | Technology | Typical speed (operations/second) |
|---|---|---|---|
| 1 | 1946-1957 | Vacuum tube | 40,000 |
| 2 | 1957-1964 | Transistor | 200,000 |
| 3 | 1965-1971 | Small- and medium-scale integration | 1,000,000 |
| 4 | 1972-1977 | Large-scale integration | 10,000,000 |
| 5 | 1978-1991 | Very-large-scale integration | 100,000,000 |
| 6 | 1991- | Ultra-large-scale integration | more than 1,000,000,000 |

## Key Concepts
| Term | Definition |
|---|---|
| Stored-program concept | Instructions and data are both stored in main memory; first implemented in the IAS computer |
| von Neumann machine | A computer with the IAS structure: memory, ALU, control unit, I/O. Nearly all computers today |
| Word | One storage location. IAS: 40 bits |
| Opcode | Operation code part of an instruction. IAS: 8 bits |
| Instruction cycle | Fetch cycle then execute cycle, repeated |

## IAS Computer
- Memory: **4,096 words of 40 bits** (data and instructions together)
- Number format: 1 sign bit + 39-bit value
- Instruction word: two 20-bit instructions, each = **8-bit opcode + 12-bit address**
- 21 instructions in total; 12-bit address reaches 4,096 locations
- Parts: main memory, ALU (binary data), control unit, I/O equipment operated by the control unit

> [!note] Source inconsistency
> The reading says addresses are "numbered from 0 to 999" while also giving 4,096 words and a 12-bit address field. The 12 bits address 4,096 locations (0 to 4095). Confirm with the instructor.

**Registers**
| Register | Contents |
|---|---|
| MBR (memory buffer) | Word to or from memory or I/O |
| MAR (memory address) | Memory address of the word to read into or write from the MBR |
| IR (instruction register) | The 8-bit opcode being executed |
| IBR (instruction buffer) | Right-hand instruction of a word, held temporarily |
| PC (program counter) | Address of the next instruction pair to fetch |
| AC (accumulator) and MQ (multiplier quotient) | Operands and results of ALU operations. 40-bit x 40-bit gives 80 bits: most significant 40 in AC, least significant in MQ |

## Instruction Cycle
**Fetch**
1. If the next instruction is in the IBR: IR <- IBR(0:7), MAR <- IBR(8:19). No memory access.
2. Otherwise: MAR <- PC, MBR <- M(MAR). Then:
   - Left instruction needed: IBR <- MBR(20:39), IR <- MBR(0:7), MAR <- MBR(8:19)
   - Right instruction needed: IR <- MBR(20:27), MAR <- MBR(28:39)
3. PC <- PC + 1

**Execute:** control circuitry decodes the opcode in the IR and sends signals to move data or run an ALU operation. Example: `LOAD M(X)` does MBR <- M(MAR), then AC <- MBR. For a conditional jump, if AC > 0 the PC branches to M(X,0:19).

M(X) = contents of memory location X. (i:j) = bits i through j.

## IAS Instruction Set (21 instructions)
| Type | Opcode | Symbolic | Description |
|---|---|---|---|
| Data transfer | 00001010 | LOAD MQ | MQ contents to AC |
| | 00001001 | LOAD MQ,M(X) | M(X) to MQ |
| | 00100001 | STOR M(X) | AC to location X |
| | 00000001 | LOAD M(X) | M(X) to AC |
| | 00000010 | LOAD -M(X) | -M(X) to AC |
| | 00000011 | LOAD abs M(X) | Absolute value of M(X) to AC |
| | 00000100 | LOAD -abs M(X) | -(absolute value of M(X)) to AC |
| Unconditional branch | 00001101 | JUMP M(X,0:19) | Next instruction from left half of M(X) |
| | 00001110 | JUMP M(X,20:39) | Next instruction from right half of M(X) |
| Conditional branch | 00001111 | JUMP+ M(X,0:19) | If AC is nonnegative, next instruction from left half of M(X) |
| | 00010000 | JUMP+ M(X,20:39) | If AC is nonnegative, next instruction from right half of M(X) |
| Arithmetic | 00000101 | ADD M(X) | AC + M(X) to AC |
| | 00000111 | ADD abs M(X) | AC + abs M(X) to AC |
| | 00000110 | SUB M(X) | AC - M(X) to AC |
| | 00001000 | SUB abs M(X) | AC - abs M(X) to AC |
| | 00001011 | MUL M(X) | M(X) x MQ; most significant bits to AC, least to MQ |
| | 00001100 | DIV M(X) | AC / M(X); quotient to MQ, remainder to AC |
| | 00010100 | LSH | Multiply AC by 2 (shift left one bit) |
| | 00010101 | RSH | Divide AC by 2 (shift right one bit) |
| Address modify | 00010010 | STOR M(X,8:19) | Replace left address field at M(X) with the 12 rightmost bits of AC |
| | 00010011 | STOR M(X,28:39) | Replace right address field at M(X) with the 12 rightmost bits of AC |

## Von Neumann's Five Parts (1945 proposal)
| Part | Role |
|---|---|
| CA (arithmetic) | Specialized organs for add, subtract, multiply, divide |
| CC (central control) | Sequencing of operations; kept separate from stored instructions |
| M (memory) | Holds instructions and data |
| I (input) | Transfers from outside medium R into C and M; always via M |
| O (output) | Transfers from C and M to R; always via M |

## Persons, Dates, and Events
| Person | Date | What happened |
|---|---|---|
| John von Neumann | 1945 | Proposed the EDVAC (Electronic Discrete Variable Computer), first publication of the stored-program idea |
| Alan Turing | About 1945 | Developed the stored-program idea at about the same time |
| John von Neumann and colleagues | 1946 | Began designing the IAS computer at the Princeton Institute for Advanced Studies |
| IAS computer | 1952 | Completed; prototype of all later general-purpose computers |
| First generation | 1946-1957 | Vacuum-tube computers |

## Summary
1. Computer technology moved from vacuum tubes to transistors to integrated circuits, with speed up from 40,000 to over a billion operations per second.
2. The stored-program IAS design (memory, ALU, control unit, I/O) is the model for nearly all computers.
3. The IAS repeats a fetch cycle and an execute cycle, using MAR, MBR, IR, IBR, PC, AC and MQ.
