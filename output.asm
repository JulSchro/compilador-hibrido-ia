section .data
    a dd 0
    b dd 0
    t1 dd 0
    t2 dd 0
    c dd 0
    t3 dd 0
    d dd 0
    t4 dd 0
    L1 dd 0
    t5 dd 0
    msg db "Resultado: ", 0
    newline db 10, 0

section .text
global _start

_start:
    ; a = 5
    mov eax, 5
    mov [a], eax
    ; b = 10
    mov eax, 10
    mov [b], eax
    ; t1 = b
    mov eax, [b]
    mov [t1], eax
    ; t2 = a + t1
    mov eax, [a]
    mov ebx, [t1]
    add eax, ebx
    mov [t2], eax
    ; c = t2
    mov eax, [t2]
    mov [c], eax
    ; t3 = c
    mov eax, [c]
    mov [t3], eax
    ; d = t3
    mov eax, [t3]
    mov [d], eax
    ; t4 = d > 20
    mov eax, [d]
    mov ebx, 20
    cmp eax, ebx
    setg al
    movzx eax, al
    mov [t4], eax
    ; ifFalse t4 goto L1
    mov eax, [t4]
    cmp eax, 0
    je L1
    ; t5 = d
    mov eax, [d]
    mov [t5], eax
    ; d = t5
    mov eax, [t5]
    mov [d], eax
L1:
    ; print(d)
    ; En esta versión se deja como comentario lógico
    ; Valor final almacenado en memoria: [d]

    ; Salida del programa
    mov eax, 1
    mov ebx, 0
    int 0x80