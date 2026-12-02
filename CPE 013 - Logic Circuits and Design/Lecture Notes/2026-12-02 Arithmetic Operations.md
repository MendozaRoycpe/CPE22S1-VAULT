---
type: lecture
course: CPE 013
topic: Arithmetic Operations in Number Systems
date: 2026-12-02
tags: [cpe013, lecture, number-system, arithmetic]
---
# Arithmetic Operations in Number Systems

Course: [[CPE 013 Index]] | Previous: [[2026-12-02 Number System Conversion]]

## Rules
**Binary addition**
| A + B | Sum | Carry |
|---|---|---|
| 0 + 0 | 0 | 0 |
| 0 + 1 | 1 | 0 |
| 1 + 0 | 1 | 0 |
| 1 + 1 | 0 | 1 |

**Binary subtraction**
| A - B | Difference | Borrow |
|---|---|---|
| 0 - 0 | 0 | 0 |
| 1 - 0 | 1 | 0 |
| 1 - 1 | 0 | 0 |
| 0 - 1 | 1 | 1 (borrow 2 from the next column) |

> [!note] Slide detail
> The slide table lists the difference for 0 - 1 as 0 with borrow 1. In practice, borrowing 2 makes it 2 - 1 = 1, which is what the slide's own worked examples use.

**Binary multiplication:** 0x0 = 0, 0x1 = 0, 1x0 = 0, 1x1 = 1. Multiply by each multiplier bit, shift left per position, then add.

**Other bases:** same rules as decimal. Carry when a column reaches the base. Borrow a group of 8 (octal) or 16 (hex).

## Worked Examples
| Operation | Base | Working | Answer |
|---|---|---|---|
| 0011010 + 0001100 | 2 | 26 + 12 = 38 | 0100110 |
| 11011 + 1010 | 2 | 27 + 10 = 37 | 100101 |
| 456 + 123 | 8 | 302 + 83 = 385 | 601 |
| 321 + 47 | 8 | 209 + 39 = 248 | 370 |
| 4A6 + 1B3 | 16 | 1190 + 435 = 1625 | 659 |
| B84F + A53 | 16 | 47183 + 2643 = 49826 | C2A2 |
| 0011010 - 0001100 | 2 | 26 - 12 = 14 | 0001110 |
| 11011 - 101 | 2 | 27 - 5 = 22 | 10110 |
| 456 - 173 | 8 | 302 - 123 = 179 | 263 |
| 321 - 47 | 8 | 209 - 39 = 170 | 252 |
| 4A6 - 1B3 | 16 | 1190 - 435 = 755 | 2F3 |
| B84F - A53 | 16 | 47183 - 2643 = 44540 | ADFC |
| 11011 x 101 | 2 | 27 x 5 = 135 | 10000111 |
| 321 x 47 | 8 | 209 x 39 = 8151 | 17727 |
| B84F x A53 | 16 | 47183 x 2643 = 124,704,669 | 76ED79D |
| 101010 / 110 | 2 | 42 / 6 = 7 | 111 |
| 11011 / 101 | 2 | 27 / 5 = 5 r 2 | 101 r 10 |
| 3443 / 7 | 8 | 1827 / 7 = 261 | 405 |
| B84F / A | 16 | 47183 / 10 = 4718 r 3 | 126E r 3 |

Slide errors: the octal subtraction slide header reads "456 - 173 = 333₈" but its own working gives 263₈ (179₁₀), which is correct.

## Persons, Dates, and Events
| Person | Date | What happened |
|---|---|---|
| None named in the materials | 2026-12-02 | Arithmetic operations slides shared for CPE 013 |
| Instructor: Lloyd Aldrin T. Pornobi | To be confirmed | Board work/seatwork given at the end of the slides (blank on the slides) |

## Summary
1. Every base follows the same carry and borrow logic; only the base changes.
2. Multiplication is repeated shifted addition; division is repeated subtraction.
3. Check any answer by converting to decimal.
