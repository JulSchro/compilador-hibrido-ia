function lexer(input) {
    const tokens = [];
    const regex = /\s+|int|if|print|[a-zA-Z_][a-zA-Z0-9_]*|\d+|==|!=|>=|<=|>|<|[+\-*/=;(){}]/g;

    let match;

    while ((match = regex.exec(input)) !== null) {
        const value = match[0];

        if (/^\s+$/.test(value)) continue;

        let type;

        if (value === "int") type = "INT";
        else if (value === "if") type = "IF";
        else if (value === "print") type = "PRINT";
        else if (/^\d+$/.test(value)) type = "NUMBER";
        else if (/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(value)) type = "IDENTIFIER";
        else if (["+", "-", "*", "/"].includes(value)) type = "OPERATOR";
        else if ([">", "<", ">=", "<=", "==", "!="].includes(value)) type = "COMPARATOR";
        else if (value === "=") type = "ASSIGN";
        else if (value === ";") type = "SEMICOLON";
        else if (value === "(") type = "LPAREN";
        else if (value === ")") type = "RPAREN";
        else if (value === "{") type = "LBRACE";
        else if (value === "}") type = "RBRACE";
        else throw new Error(`Token no reconocido: ${value}`);

        tokens.push({ type, value });
    }

    return tokens;
}

module.exports = lexer;