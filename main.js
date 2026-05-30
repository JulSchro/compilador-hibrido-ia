const fs = require("fs");
const lexer = require("./lexer");
const Parser = require("./parser");
const QuadrupleGenerator = require("./quadruples");
const Optimizer = require("./optimizer");
const CodeGenerator = require("./codeGenerator");

const input = fs.readFileSync("input.txt", "utf8");

console.log("===== CÓDIGO FUENTE =====");
console.log(input);

const tokens = lexer(input);

console.log("\n===== TOKENS =====");
console.table(tokens);

const parser = new Parser(tokens);
const ast = parser.parse();

console.log("\n===== ÁRBOL SINTÁCTICO ABSTRACTO =====");
console.log(JSON.stringify(ast, null, 2));

const quadrupleGenerator = new QuadrupleGenerator();
const quadruples = quadrupleGenerator.generate(ast);

console.log("\n===== CUÁDRUPLOS ORIGINALES =====");
console.table(quadruples);

const optimizer = new Optimizer();
const optimizedQuadruples = optimizer.optimize(quadruples);

const originalCost = optimizer.calculateCost(quadruples);
const optimizedCost = optimizer.calculateCost(optimizedQuadruples);

console.log("\n===== CUÁDRUPLOS OPTIMIZADOS =====");
console.table(optimizedQuadruples);

console.log("\n===== COMPARATIVA DE COSTOS =====");
console.table([
    {
        version: "Sin optimizar",
        instrucciones: quadruples.length,
        costo: originalCost
    },
    {
        version: "Optimización manual",
        instrucciones: optimizedQuadruples.length,
        costo: optimizedCost
    }
]);

const codeGenerator = new CodeGenerator();
const assemblyCode = codeGenerator.generate(optimizedQuadruples);

console.log("\n===== CÓDIGO ENSAMBLADOR GENERADO =====");
console.log(assemblyCode);

fs.writeFileSync("quadruples.json", JSON.stringify(quadruples, null, 2));
fs.writeFileSync("quadruples_optimized.json", JSON.stringify(optimizedQuadruples, null, 2));
fs.writeFileSync("output.asm", assemblyCode);

console.log("\nArchivos generados:");
console.log("- quadruples.json");
console.log("- quadruples_optimized.json");
console.log("- output.asm");