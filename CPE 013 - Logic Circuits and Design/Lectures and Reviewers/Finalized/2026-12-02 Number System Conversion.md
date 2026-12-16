---
type: lecture
course: CPE 013
topic: Number System Conversion
date: 2026-12-02
tags: [cpe013, lecture, number-system, conversion]
---
# Number System Conversion

Course: [[CPE 013 Index]] | Previous: [[2026-12-02 Number Systems]] | Next: [[2026-12-02 Arithmetic Operations]]

## Methods
| From | To | Method |
|---|---|---|
| Any base | Decimal | Multiply each digit by base^position and add |
| Decimal | Binary / Octal / Hex | Divide repeatedly by 2 / 8 / 16, record remainders, read bottom to top |
| Binary | Octal | Group bits in 3s from the right (pad with 0s on the left), convert each group |
| Binary | Hex | Group bits in 4s from the right (pad with 0s on the left), convert each group |
| Octal | Binary | Replace each digit with its 3-bit code |
| Hex | Binary | Replace each digit with its 4-bit code |

Octal digit to 3 bits: 0=000, 1=001, 2=010, 3=011, 4=100, 5=101, 6=110, 7=111.

## Worked Examples
**Decimal to binary:** 43₁₀
| Divide | Quotient | Remainder |
|---|---|---|
| 43 / 2 | 21 | 1 (LSB) |
| 21 / 2 | 10 | 1 |
| 10 / 2 | 5 | 0 |
| 5 / 2 | 2 | 1 |
| 2 / 2 | 1 | 0 |
| 1 / 2 | 0 | 1 (MSB) |

Read bottom to top: **43₁₀ = 101011₂**

**Decimal to octal:** 473 / 8 = 59 r **1**; 59 / 8 = 7 r **3**; 7 / 8 = 0 r **7**. Read bottom to top: **473₁₀ = 731₈**

**Decimal to hex:** 423 / 16 = 26 r **7**; 26 / 16 = 1 r **10 (A)**; 1 / 16 = 0 r **1**. Read bottom to top: **423₁₀ = 1A7₁₆**

**Binary to octal:** 10110010101₂ is 11 bits. Pad to 12: 010 110 010 101 = 2 6 2 5. Answer: **2625₈**
> [!warning] Slide error
> The slide labels the binary number "1011001010₁₂" (subscript 12) and shows it as 10110010101 in the diagram. The 11-bit number 10110010101₂ is the one that equals 2625₈. The 10-bit number 1011001010₂ is 1312₈.

**Binary to hex:** 10110110101₂ is 11 bits. Pad to 12: 0101 1011 0101 = 5 B 5. Answer: **5B5₁₆**
> [!warning] Slide error
> The slide groups it as 1101 1011 0101 and answers DB5₁₆. That adds an extra leading 1. The correct grouping of 10110110101₂ gives 5B5₁₆. DB5₁₆ = 110110110101₂.

**Octal to binary:** 54673₈ = 101 100 110 111 011 = **101100110111011₂**

## Board Work (solved)
| Base 2 | Base 10 | Base 8 | Base 16 |
|---|---|---|---|
| **11101** | 29 | 35 | 1D |
| 11111011011 | **2011** | 3733 | 7DB |
| 11011111 | 223 | **337** | DF |
| 110010101110 | 3246 | 6256 | **CAE** |

Bold = given. All values checked by computation.

## Persons, Dates, and Events
| Person | Date | What happened |
|---|---|---|
| None named in the materials | 2026-12-02 | Conversion slides (Module 1) shared for CPE 013 |
| Instructor: Lloyd Aldrin T. Pornobi | To be confirmed | Board work given on conversion between bases 2, 10, 8, 16 |

## Summary
1. Going to decimal uses weights; coming from decimal uses repeated division.
2. Binary to octal or hex needs no decimal step: group bits by 3 or 4.
3. Always group from the right and pad on the left.
