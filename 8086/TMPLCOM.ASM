; COM starter - build with: MKCOM name r
.MODEL TINY
.CODE
ORG 100h
START:
    MOV AH, 09h          ; print the $-terminated string at DS:DX
    LEA DX, msg
    INT 21h
    INT 20h              ; exit to DOS
msg DB 'Hello, 8086!', 0Dh, 0Ah, '$'
END START
