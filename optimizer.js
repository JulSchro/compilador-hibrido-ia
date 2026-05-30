class Optimizer {
    optimize(quadruples) {
        let optimized = [...quadruples];

        optimized = this.constantFolding(optimized);
        optimized = this.algebraicSimplification(optimized);
        optimized = this.removeUnusedDeclarations(optimized);

        return optimized;
    }

    constantFolding(quadruples) {
        return quadruples.map(q => {
            if (["+", "-", "*", "/"].includes(q.op)) {
                const left = Number(q.arg1);
                const right = Number(q.arg2);

                if (!isNaN(left) && !isNaN(right)) {
                    let result;

                    switch (q.op) {
                        case "+":
                            result = left + right;
                            break;
                        case "-":
                            result = left - right;
                            break;
                        case "*":
                            result = left * right;
                            break;
                        case "/":
                            result = right !== 0 ? left / right : null;
                            break;
                    }

                    if (result !== null) {
                        return {
                            op: "=",
                            arg1: result.toString(),
                            arg2: "-",
                            result: q.result
                        };
                    }
                }
            }

            return q;
        });
    }

    algebraicSimplification(quadruples) {
        return quadruples.map(q => {
            if (q.op === "*" && q.arg2 === "1") {
                return {
                    op: "=",
                    arg1: q.arg1,
                    arg2: "-",
                    result: q.result
                };
            }

            if (q.op === "*" && q.arg1 === "1") {
                return {
                    op: "=",
                    arg1: q.arg2,
                    arg2: "-",
                    result: q.result
                };
            }

            if (q.op === "+" && q.arg2 === "0") {
                return {
                    op: "=",
                    arg1: q.arg1,
                    arg2: "-",
                    result: q.result
                };
            }

            if (q.op === "+" && q.arg1 === "0") {
                return {
                    op: "=",
                    arg1: q.arg2,
                    arg2: "-",
                    result: q.result
                };
            }

            if (q.op === "-" && q.arg2 === "0") {
                return {
                    op: "=",
                    arg1: q.arg1,
                    arg2: "-",
                    result: q.result
                };
            }

            return q;
        });
    }

    removeUnusedDeclarations(quadruples) {
        return quadruples.filter(q => q.op !== "DECL");
    }

    calculateCost(quadruples) {
        let cost = 0;

        for (const q of quadruples) {
            switch (q.op) {
                case "+":
                case "-":
                    cost += 2;
                    break;

                case "*":
                case "/":
                    cost += 3;
                    break;

                case "=":
                    cost += 1;
                    break;

                case ">":
                case "<":
                case ">=":
                case "<=":
                case "==":
                case "!=":
                    cost += 2;
                    break;

                case "ifFalse":
                case "LABEL":
                case "PRINT":
                    cost += 1;
                    break;

                default:
                    cost += 1;
            }
        }

        return cost;
    }
}

module.exports = Optimizer;