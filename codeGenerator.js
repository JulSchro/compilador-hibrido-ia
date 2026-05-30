class CodeGenerator {
    constructor() {
        this.dataSection = [];
        this.textSection = [];
        this.variables = new Set();
    }

    generate(quadruples) {
        this.collectVariables(quadruples);

        this.dataSection.push("section .data");

        for (const variable of this.variables) {
            this.dataSection.push(`    ${variable} dd 0`);
        }

        this.dataSection.push(`    msg db "Resultado: ", 0`);
        this.dataSection.push(`    newline db 10, 0`);

        this.textSection.push("");
        this.textSection.push("section .text");
        this.textSection.push("global _start");
        this.textSection.push("");
        this.textSection.push("_start:");

        for (const q of quadruples) {
            this.generateInstruction(q);
        }

        this.textSection.push("");
        this.textSection.push("    ; Salida del programa");
        this.textSection.push("    mov eax, 1");
        this.textSection.push("    mov ebx, 0");
        this.textSection.push("    int 0x80");

        return [...this.dataSection, ...this.textSection].join("\n");
    }

    collectVariables(quadruples) {
        for (const q of quadruples) {
            for (const value of [q.arg1, q.arg2, q.result]) {
                if (this.isVariable(value) || this.isTemp(value)) {
                    this.variables.add(value);
                }
            }
        }
    }

    generateInstruction(q) {
        switch (q.op) {
            case "=":
                this.textSection.push(`    ; ${q.result} = ${q.arg1}`);
                this.loadToRegister("eax", q.arg1);
                this.textSection.push(`    mov [${q.result}], eax`);
                break;

            case "+":
                this.textSection.push(`    ; ${q.result} = ${q.arg1} + ${q.arg2}`);
                this.loadToRegister("eax", q.arg1);
                this.loadToRegister("ebx", q.arg2);
                this.textSection.push("    add eax, ebx");
                this.textSection.push(`    mov [${q.result}], eax`);
                break;

            case "-":
                this.textSection.push(`    ; ${q.result} = ${q.arg1} - ${q.arg2}`);
                this.loadToRegister("eax", q.arg1);
                this.loadToRegister("ebx", q.arg2);
                this.textSection.push("    sub eax, ebx");
                this.textSection.push(`    mov [${q.result}], eax`);
                break;

            case "*":
                this.textSection.push(`    ; ${q.result} = ${q.arg1} * ${q.arg2}`);
                this.loadToRegister("eax", q.arg1);
                this.loadToRegister("ebx", q.arg2);
                this.textSection.push("    imul eax, ebx");
                this.textSection.push(`    mov [${q.result}], eax`);
                break;

            case "/":
                this.textSection.push(`    ; ${q.result} = ${q.arg1} / ${q.arg2}`);
                this.loadToRegister("eax", q.arg1);
                this.textSection.push("    cdq");
                this.loadToRegister("ebx", q.arg2);
                this.textSection.push("    idiv ebx");
                this.textSection.push(`    mov [${q.result}], eax`);
                break;

            case ">":
                this.textSection.push(`    ; ${q.result} = ${q.arg1} > ${q.arg2}`);
                this.loadToRegister("eax", q.arg1);
                this.loadToRegister("ebx", q.arg2);
                this.textSection.push("    cmp eax, ebx");
                this.textSection.push("    setg al");
                this.textSection.push("    movzx eax, al");
                this.textSection.push(`    mov [${q.result}], eax`);
                break;

            case "<":
                this.textSection.push(`    ; ${q.result} = ${q.arg1} < ${q.arg2}`);
                this.loadToRegister("eax", q.arg1);
                this.loadToRegister("ebx", q.arg2);
                this.textSection.push("    cmp eax, ebx");
                this.textSection.push("    setl al");
                this.textSection.push("    movzx eax, al");
                this.textSection.push(`    mov [${q.result}], eax`);
                break;

            case "ifFalse":
                this.textSection.push(`    ; ifFalse ${q.arg1} goto ${q.result}`);
                this.loadToRegister("eax", q.arg1);
                this.textSection.push("    cmp eax, 0");
                this.textSection.push(`    je ${q.result}`);
                break;

            case "LABEL":
                this.textSection.push(`${q.arg1}:`);
                break;

            case "PRINT":
                this.textSection.push(`    ; print(${q.arg1})`);
                this.textSection.push(`    ; En esta versión se deja como comentario lógico`);
                this.textSection.push(`    ; Valor final almacenado en memoria: [${q.arg1}]`);
                break;

            default:
                this.textSection.push(`    ; Operación no soportada: ${q.op}`);
        }
    }

    loadToRegister(register, value) {
        if (this.isNumber(value)) {
            this.textSection.push(`    mov ${register}, ${value}`);
        } else {
            this.textSection.push(`    mov ${register}, [${value}]`);
        }
    }

    isNumber(value) {
        return /^-?\d+$/.test(value);
    }

    isTemp(value) {
        return /^t\d+$/.test(value);
    }

    isVariable(value) {
        return /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(value) &&
            !["LABEL", "PRINT", "ifFalse"].includes(value);
    }
}

module.exports = CodeGenerator;