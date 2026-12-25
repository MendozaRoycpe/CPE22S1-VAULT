.MODEL SMALL
.STACK 100H
.DATA
    var1 DW 10
    var2 DW 4
    var3 DW 9
    var4 DW ?

.CODE
MAIN PROC
    MOV AX, @DATA
    MOV DS, AX

    MOV AX, var1
    MOV BX, -5
    IMUL BX             ; AX = var1 * -5

    MOV CX, var2
    NEG CX              ; CX = -var2
    ADD CX, var3        ; CX = -var2 + var3

    CWD                 ; Sign-extend AX into DX:AX
    IDIV CX             ; AX = (var1 * -5) / (-var2 + var3)
    MOV var4, AX

    MOV AH, 4CH
    INT 21H
MAIN ENDP
END MAIN