---
type: reviewer
course: CPE 013
coverage: Number systems, conversion, arithmetic operations
tags: [cpe013, reviewer]
---
# CPE 013 Reviewer: Number Systems

Source notes: [[2026-12-02 Number Systems]], [[2026-12-02 Number System Conversion]], [[2026-12-02 Arithmetic Operations]]

## 1. Key Terms
| Term | Definition |
|---|---|
| Base (radix) | Number of distinct symbols in a number system |
| Positional value | Digit x base^position, position 0 at the right |
| MSB / LSB | Leftmost / rightmost bit |
| Binary | Base 2, symbols 0-1 |
| Octal | Base 8, symbols 0-7 |
| Decimal | Base 10, symbols 0-9 |
| Hexadecimal | Base 16, symbols 0-9 and A-F (A=10 ... F=15) |
| Carry / Borrow | Overflow to / loan from the next column; a loan is worth the base (2, 8, or 16) |

## 2. Formulas and Rules
| Task | Rule |
|---|---|
| Any base to decimal | Sum of digit x base^position |
| Decimal to base b | Divide repeatedly by b; read remainders bottom to top |
| Binary to octal | Group bits in 3s from the right, pad left with 0s |
| Binary to hex | Group bits in 4s from the right, pad left with 0s |
| Octal / hex to binary | Each digit becomes 3 / 4 bits |
| Binary add | 0+0=0, 0+1=1, 1+1=0 carry 1 |
| Binary subtract | 1-1=0, 1-0=1, 0-1=1 borrow 1 |
| Binary multiply | 1x1=1, all other products 0; shift and add |
| Binary divide | Long division using subtraction |

## 3. Bit Codes
| Hex | Dec | Oct | Binary |
|---|---|---|---|
| 8 | 8 | 10 | 1000 |
| 9 | 9 | 11 | 1001 |
| A | 10 | 12 | 1010 |
| B | 11 | 13 | 1011 |
| C | 12 | 14 | 1100 |
| D | 13 | 15 | 1101 |
| E | 14 | 16 | 1110 |
| F | 15 | 17 | 1111 |

Digits 0-7 are the same in hex, decimal, and octal; their binary codes are 0000-0111.

## 4. Worked Examples
**Given** 27FB₁₆. **Required:** decimal. **Solution:** 2x4096 + 7x256 + 15x16 + 11 = 8192 + 1792 + 240 + 11. **Answer:** 10235₁₀.

**Given** 43₁₀. **Required:** binary. **Solution:** remainders bottom to top of 43/2... = 1,0,1,0,1,1. **Answer:** 101011₂.

**Given** 423₁₀. **Required:** hex. **Solution:** 423/16 = 26 r 7; 26/16 = 1 r A; 1/16 = 0 r 1. **Answer:** 1A7₁₆.

**Given** 10110110101₂. **Required:** hex. **Solution:** pad to 0101 1011 0101. **Answer:** 5B5₁₆.

**Given** 54673₈. **Required:** binary. **Solution:** 101 100 110 111 011. **Answer:** 101100110111011₂.

**Given** 11011₂ + 1010₂. **Solution:** 27 + 10 = 37. **Answer:** 100101₂.

**Given** B84F₁₆ - A53₁₆. **Solution:** 47183 - 2643 = 44540. **Answer:** ADFC₁₆.

**Given** 321₈ x 47₈. **Solution:** 209 x 39 = 8151. **Answer:** 17727₈.

**Given** B84F₁₆ / A₁₆. **Solution:** 47183 / 10 = 4718 r 3. **Answer:** 126E₁₆ remainder 3.

## 5. Common Mistakes
- Using 10 instead of 11 for B (the slide's 10234 should be 10235)
- Grouping bits from the left instead of the right
- Adding extra leading bits when padding (the slide's DB5 should be 5B5)
- Reading division remainders top to bottom instead of bottom to top
- Borrowing 10 in octal or hex; borrow 8 or 16

## 6. Practice Problems (answers below)
1. 11101₂ to decimal, octal, hex
2. 2011₁₀ to binary, octal, hex
3. 337₈ to binary and hex
4. CAE₁₆ to binary and octal
5. 1101₂ + 1011₂
6. 3A₁₆ - 1F₁₆

**Answers:** 1) 29, 35₈, 1D₁₆. 2) 11111011011₂, 3733₈, 7DB₁₆. 3) 11011111₂, DF₁₆. 4) 110010101110₂, 6256₈. 5) 11000₂. 6) 1B₁₆.
