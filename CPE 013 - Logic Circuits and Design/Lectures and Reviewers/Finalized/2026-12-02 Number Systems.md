---
type: lecture
course: CPE 013
topic: Number Systems
date: 2026-12-02
tags: [cpe013, lecture, number-system]
---
# Number Systems

> [!info] Source
> Module 1 slides "Number System Conversion" and the "1.1 Number System" text (source credited on the slide: tutorialspoint). Detailed discussion is covered in the synchronous session. The date in the filename is the day the materials were received; rename if the class date differs.

Course: [[CPE 013 Index]] | Next: [[2026-12-02 Number System Conversion]], [[2026-12-02 Arithmetic Operations]]

## Key Concepts
| Term | Definition | Example |
|---|---|---|
| Number system | A way of representing numbers using a set of symbols and a base | Decimal, binary, octal, hexadecimal |
| Base (radix) | Count of distinct symbols in the system | Base 2 has 2 symbols |
| Positional value | Each digit's value is digit x base^position, counted from 0 at the right | 726 in octal = 7x8^2 + 2x8^1 + 6x8^0 |
| Decimal (base 10) | Symbols 0-9, weights are powers of 10 | 4,3 in 43 |
| Binary (base 2) | Symbols 0 and 1, weights are powers of 2 | 11010 |
| Octal (base 8) | Symbols 0-7, weights are powers of 8 | 726 |
| Hexadecimal (base 16) | Symbols 0-9 and A-F (A=10 ... F=15), weights are powers of 16 | 27FB |
| MSB / LSB | Most / least significant bit: leftmost / rightmost | In 1011, MSB = 1 (left) |

## Symbols and Weights
| Base | Symbols | Weights (right to left) |
|---|---|---|
| 2 | 0, 1 | 1, 2, 4, 8, 16, 32 |
| 8 | 0-7 | 1, 8, 64, 512, 4096 |
| 10 | 0-9 | 1, 10, 100, 1000 |
| 16 | 0-9, A-F | 1, 16, 256, 4096, 65536 |

## Number System Relationship (0 to 15)
| Hex | Decimal | Octal | Binary |
|---|---|---|---|
| 0 | 0 | 0 | 0000 |
| 1 | 1 | 1 | 0001 |
| 2 | 2 | 2 | 0010 |
| 3 | 3 | 3 | 0011 |
| 4 | 4 | 4 | 0100 |
| 5 | 5 | 5 | 0101 |
| 6 | 6 | 6 | 0110 |
| 7 | 7 | 7 | 0111 |
| 8 | 8 | 10 | 1000 |
| 9 | 9 | 11 | 1001 |
| A | 10 | 12 | 1010 |
| B | 11 | 13 | 1011 |
| C | 12 | 14 | 1100 |
| D | 13 | 15 | 1101 |
| E | 14 | 16 | 1110 |
| F | 15 | 17 | 1111 |

## Worked Examples (to decimal)
**Binary:** 11010₂
- Given: 11010₂. Required: decimal.
- Solution: 1x16 + 1x8 + 0x4 + 1x2 + 0x1 = 16 + 8 + 2
- Answer: **26₁₀**

**Octal:** 726₈ = 7x64 + 2x8 + 6 = 448 + 16 + 6 = **470₁₀**

**Hexadecimal:** 27FB₁₆ = 2x4096 + 7x256 + 15x16 + 11x1 = 8192 + 1792 + 240 + 11 = **10235₁₀**
> [!warning] Slide error
> The slide writes the last term as 10x16^0 and the answer 10234. The last digit B is 11, not 10, so the correct answer is 10235.

## Persons, Dates, and Events
| Person | Date | What happened |
|---|---|---|
| None named in the materials | 2026-12-02 | Number system materials shared for CPE 013 |
| Instructor: Lloyd Aldrin T. Pornobi | To be confirmed | Detailed lesson to be discussed in the synchronous session |

## Summary
1. A number's value depends on each digit's position and the base.
2. Binary, octal, and hexadecimal are related: one octal digit = 3 bits, one hex digit = 4 bits.
3. To convert to decimal, multiply each digit by its weight and add.
