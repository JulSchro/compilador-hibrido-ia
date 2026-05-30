class QuadrupleGenerator {
    constructor() {
        this.quadruples = [];
        this.tempCounter = 1;
        this.labelCounter = 1;
    }

    newTemp() {
        return `t${this.tempCounter++}`;
    }

    newLabel() {
        return `L${this.labelCounter++}`;
    }

    generate(ast) {
        for (const statement of ast.body) {
            this.generateStatement(statement);
        }

        return this.quadruples;
    }

    generateStatement(statement) {
        switch (statement.type) {
            case "Declaration":
                this.quadruples.push({
                    op: "DECL",
                    arg1: statement.name,
                    arg2: "-",
                    result: "-"
                });
                break;

            case "Assignment": {
                const value = this.generateExpression(statement.value);

                this.quadruples.push({
                    op: "=",
                    arg1: value,
                    arg2: "-",
                    result: statement.name
                });
                break;
            }

            case "IfStatement": {
                const conditionTemp = this.newTemp();
                const endLabel = this.newLabel();

                this.quadruples.push({
                    op: statement.condition.operator,
                    arg1: statement.condition.left,
                    arg2: statement.condition.right,
                    result: conditionTemp
                });

                this.quadruples.push({
                    op: "ifFalse",
                    arg1: conditionTemp,
                    arg2: "-",
                    result: endLabel
                });

                for (const bodyStatement of statement.body) {
                    this.generateStatement(bodyStatement);
                }

                this.quadruples.push({
                    op: "LABEL",
                    arg1: endLabel,
                    arg2: "-",
                    result: "-"
                });

                break;
            }

            case "PrintStatement":
                this.quadruples.push({
                    op: "PRINT",
                    arg1: statement.value,
                    arg2: "-",
                    result: "-"
                });
                break;

            default:
                throw new Error(`Tipo de sentencia no soportado: ${statement.type}`);
        }
    }

    generateExpression(expression) {
        switch (expression.type) {
            case "NumberLiteral":
                return expression.value;

            case "Identifier":
                return expression.name;

            case "BinaryExpression": {
                const left = this.generateExpression(expression.left);
                const right = this.generateExpression(expression.right);
                const temp = this.newTemp();

                this.quadruples.push({
                    op: expression.operator,
                    arg1: left,
                    arg2: right,
                    result: temp
                });

                return temp;
            }

            default:
                throw new Error(`Expresión no soportada: ${expression.type}`);
        }
    }
}

module.exports = QuadrupleGenerator;