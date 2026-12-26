; EXE starter - build with: ASM name r
.MODEL SMALL
.STACK 100h
.DATA
msg DB 'Hello, 8086!', 0Dh, 0Ah, '$'
.CODE
MAIN PROC
    MOV AX, @DATA        ; point DS at the data segment
    MOV DS, AX
    MOV AH, 09h          ; print the $-terminated string at DS:DX
    LEA DX, msg
    INT 21h
    MOV AH, 4Ch          ; exit to DOS
    INT 21h
MAIN ENDP
END MAIN
