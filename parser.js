class Parser {
    constructor(tokens) {
        this.tokens = tokens;
        this.current = 0;
    }

    peek() {
        return this.tokens[this.current];
    }

    consume(type) {
        const token = this.peek();

        if (!token || token.type !== type) {
            throw new Error(`Se esperaba ${type}, pero se encontró ${token ? token.type : "EOF"}`);
        }

        this.current++;
        return token;
    }

    parse() {
        const statements = [];

        while (this.current < this.tokens.length) {
            statements.push(this.parseStatement());
        }

        return {
            type: "Program",
            body: statements
        };
    }

    parseStatement() {
        const token = this.peek();

        if (token.type === "INT") {
            return this.parseDeclaration();
        }

        if (token.type === "IDENTIFIER") {
            return this.parseAssignment();
        }

        if (token.type === "IF") {
            return this.parseIf();
        }

        if (token.type === "PRINT") {
            return this.parsePrint();
        }

        throw new Error(`Sentencia no reconocida: ${token.value}`);
    }

    parseDeclaration() {
        this.consume("INT");
        const identifier = this.consume("IDENTIFIER");
        this.consume("SEMICOLON");

        return {
            type: "Declaration",
            name: identifier.value
        };
    }

    parseAssignment() {
        const identifier = this.consume("IDENTIFIER");
        this.consume("ASSIGN");
        const expression = this.parseExpression();
        this.consume("SEMICOLON");

        return {
            type: "Assignment",
            name: identifier.value,
            value: expression
        };
    }

    parseIf() {
        this.consume("IF");
        this.consume("LPAREN");

        const left = this.consume("IDENTIFIER");
        const comparator = this.consume("COMPARATOR");
        const right = this.consume("NUMBER");

        this.consume("RPAREN");
        this.consume("LBRACE");

        const body = [];

        while (this.peek().type !== "RBRACE") {
            body.push(this.parseStatement());
        }

        this.consume("RBRACE");

        return {
            type: "IfStatement",
            condition: {
                left: left.value,
                operator: comparator.value,
                right: right.value
            },
            body
        };
    }

    parsePrint() {
        this.consume("PRINT");
        this.consume("LPAREN");
        const identifier = this.consume("IDENTIFIER");
        this.consume("RPAREN");
        this.consume("SEMICOLON");

        return {
            type: "PrintStatement",
            value: identifier.value
        };
    }

    parseExpression() {
        let left = this.parseTerm();

        while (this.peek() && this.peek().type === "OPERATOR" && ["+", "-"].includes(this.peek().value)) {
            const operator = this.consume("OPERATOR").value;
            const right = this.parseTerm();

            left = {
                type: "BinaryExpression",
                operator,
                left,
                right
            };
        }

        return left;
    }

    parseTerm() {
        let left = this.parseFactor();

        while (this.peek() && this.peek().type === "OPERATOR" && ["*", "/"].includes(this.peek().value)) {
            const operator = this.consume("OPERATOR").value;
            const right = this.parseFactor();

            left = {
                type: "BinaryExpression",
                operator,
                left,
                right
            };
        }

        return left;
    }

    parseFactor() {
        const token = this.peek();

        if (token.type === "NUMBER") {
            return {
                type: "NumberLiteral",
                value: this.consume("NUMBER").value
            };
        }

        if (token.type === "IDENTIFIER") {
            return {
                type: "Identifier",
                name: this.consume("IDENTIFIER").value
            };
        }

        throw new Error(`Factor no válido: ${token.value}`);
    }
}

module.exports = Parser;