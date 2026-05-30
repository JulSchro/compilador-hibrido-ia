# Compilador Híbrido con IA

## Proyecto Integrador - Lenguajes y Autómatas II

Este proyecto consiste en la construcción de un pipeline de compilación completo para un micro-lenguaje. El compilador realiza análisis léxico, análisis sintáctico, generación de cuádruplos, optimización de código intermedio, comparación de costos de ejecución y generación de código ensamblador tipo x86.

Además, el proyecto integra el uso de inteligencia artificial mediante Gemini Code Assist para comparar la optimización manual contra una optimización asistida por IA.

---

## Objetivo del proyecto

Desarrollar un compilador básico para un micro-lenguaje que permita demostrar las principales etapas de traducción de código fuente hacia código objeto, integrando técnicas de optimización y generación de ensamblador.

El flujo principal del compilador es:

```txt
Código fuente
↓
Análisis léxico
↓
Análisis sintáctico
↓
Árbol sintáctico abstracto
↓
Generación de cuádruplos
↓
Optimización de cuádruplos
↓
Generación de ensamblador
```

---

## Tecnologías utilizadas

- Node.js
- JavaScript
- Gemini Code Assist
- Ensamblador x86
- Cuádruplos como representación intermedia
- Visual Studio Code
- PowerShell

---

## Estructura del proyecto

```txt
compilador-hibrido-ia/
│
├── input.txt
├── lexer.js
├── parser.js
├── quadruples.js
├── optimizer.js
├── codeGenerator.js
├── main.js
├── quadruples.json
├── quadruples_optimized.json
├── output.asm
├── gemini_evidence.md
├── package.json
└── README.md
```

---

## Descripción de archivos

### `input.txt`

Contiene el programa escrito en el micro-lenguaje.

Ejemplo:

```txt
int a;
int b;
int c;
int d;

a = 5;
b = 10;
c = a + b * 1;
d = c + 0;

if (d > 20) {
    d = d - 0;
}

print(d);
```

---

### `lexer.js`

Contiene el analizador léxico.

Su función es leer el código fuente y convertirlo en tokens.

Ejemplo de tokens:

```txt
INT
IDENTIFIER
ASSIGN
NUMBER
OPERATOR
SEMICOLON
IF
PRINT
```

---

### `parser.js`

Contiene el analizador sintáctico.

Su función es recibir los tokens y construir un árbol sintáctico abstracto, también conocido como AST.

El parser reconoce:

- Declaraciones de variables.
- Asignaciones.
- Expresiones aritméticas.
- Condicionales `if`.
- Instrucciones `print`.

---

### `quadruples.js`

Contiene el generador de cuádruplos.

Convierte el AST en una representación intermedia con el formato:

```txt
operador, argumento1, argumento2, resultado
```

Ejemplo:

```txt
* b 1 t1
+ a t1 t2
= t2 - c
```

---

### `optimizer.js`

Contiene el optimizador manual de cuádruplos.

Aplica optimizaciones como:

- Simplificación algebraica.
- Eliminación de declaraciones innecesarias.
- Constant folding.
- Reducción de operaciones redundantes.

Ejemplos de optimización:

```txt
b * 1  → b
c + 0  → c
d - 0  → d
```

También calcula un costo estimado de ejecución para comparar el código original contra el código optimizado.

---

### `codeGenerator.js`

Contiene el generador de código ensamblador.

Convierte los cuádruplos optimizados en código ensamblador tipo x86.

Utiliza registros como:

| Registro | Uso |
|---|---|
| EAX | Acumulador principal |
| EBX | Registro auxiliar |
| ECX | Apoyo para ciclos o contadores |
| EDX | Operaciones auxiliares |

---

### `main.js`

Archivo principal del proyecto.

Ejecuta todas las fases del compilador:

```txt
1. Lee el archivo input.txt
2. Genera tokens
3. Genera el AST
4. Genera cuádruplos
5. Optimiza cuádruplos
6. Calcula costos
7. Genera ensamblador
8. Guarda archivos de salida
```

---

### `quadruples.json`

Archivo generado automáticamente.

Contiene los cuádruplos originales, antes de la optimización.

---

### `quadruples_optimized.json`

Archivo generado automáticamente.

Contiene los cuádruplos optimizados manualmente.

---

### `output.asm`

Archivo generado automáticamente.

Contiene el código ensamblador producido por el compilador.

---

### `gemini_evidence.md`

Documento donde se registra la evidencia de optimización usando Gemini Code Assist.

Incluye:

- Código fuente analizado.
- Cuádruplos originales.
- Prompt usado en Gemini.
- Respuesta resumida de Gemini.
- Cuádruplos optimizados con IA.
- Comparativa de costos.
- Conclusión.

---

## Micro-lenguaje utilizado

El micro-lenguaje implementado permite:

### Declaración de variables

```txt
int a;
int b;
int c;
```

### Asignaciones

```txt
a = 5;
b = 10;
```

### Operaciones aritméticas

```txt
c = a + b * 1;
d = c + 0;
```

### Condicional `if`

```txt
if (d > 20) {
    d = d - 0;
}
```

### Impresión lógica

```txt
print(d);
```

---

## Gramática básica del micro-lenguaje

```txt
programa      → sentencia*

sentencia     → declaracion
              | asignacion
              | if
              | print

declaracion   → int identificador ;

asignacion    → identificador = expresion ;

if            → if ( condicion ) { sentencia* }

print         → print ( identificador ) ;

condicion     → identificador comparador numero

expresion     → termino ((+ | -) termino)*

termino       → factor ((* | /) factor)*

factor        → numero | identificador
```

---

## Ejecución del proyecto

Para ejecutar el compilador, abre PowerShell dentro de la carpeta del proyecto y escribe:

```powershell
node main.js
```

---

## Salida esperada

Al ejecutar el programa, se muestran las siguientes secciones:

```txt
===== CÓDIGO FUENTE =====
===== TOKENS =====
===== ÁRBOL SINTÁCTICO ABSTRACTO =====
===== CUÁDRUPLOS ORIGINALES =====
===== CUÁDRUPLOS OPTIMIZADOS =====
===== COMPARATIVA DE COSTOS =====
===== CÓDIGO ENSAMBLADOR GENERADO =====
```

Además, se generan estos archivos:

```txt
quadruples.json
quadruples_optimized.json
output.asm
```

---

## Ejemplo de cuádruplos originales

Para el código:

```txt
c = a + b * 1;
```

Se generan cuádruplos similares a:

```txt
* b 1 t1
+ a t1 t2
= t2 - c
```

---

## Ejemplo de cuádruplos optimizados

Después de aplicar optimización manual:

```txt
* b 1 t1
```

Se convierte en:

```txt
= b - t1
```

Y una operación como:

```txt
c + 0
```

Se convierte en:

```txt
= c - t3
```

---

## Comparativa de costos

El compilador calcula un costo estimado para comparar el código original contra el código optimizado.

Tabla de costos usada:

| Operación | Costo |
|---|---:|
| Asignación `=` | 1 |
| Suma `+` | 2 |
| Resta `-` | 2 |
| Multiplicación `*` | 3 |
| División `/` | 3 |
| Comparación | 2 |
| Salto condicional | 1 |
| Etiqueta | 1 |
| Print | 1 |

Ejemplo de tabla generada:

| Versión | Instrucciones | Costo |
|---|---:|---:|
| Sin optimizar | 17 | 22 |
| Optimización manual | 13 | 16 |

---

## Optimización manual

La optimización manual implementada en el proyecto aplica reglas básicas de compiladores.

Ejemplos:

```txt
x * 1 = x
x + 0 = x
x - 0 = x
```

Esto reduce el número de instrucciones y el costo estimado de ejecución.

---

## Optimización con Gemini Code Assist

Para cumplir con la parte de optimización asistida por IA, se utilizó Gemini Code Assist como herramienta de apoyo.

El prompt utilizado fue:

```txt
Actúa como un optimizador de compiladores.
Tengo estos cuádruplos de un micro-lenguaje y quiero optimizarlos para reducir el costo de ejecución.

Aplica:
1. Simplificación algebraica.
2. Eliminación de operaciones redundantes.
3. Reducción de temporales.
4. Mejor uso de registros.
5. Reducción de accesos a memoria.

Devuélveme los cuádruplos optimizados y explica qué optimizaciones aplicaste.
```

Gemini Code Assist ayudó a identificar mejoras como:

- Eliminar operaciones con 1 y 0.
- Reducir temporales innecesarios.
- Reutilizar resultados.
- Reducir accesos a memoria.
- Mejorar la asignación conceptual de registros.

---

## Comparativa manual vs IA

| Versión | Instrucciones | Costo estimado | Mejora |
|---|---:|---:|---:|
| Sin optimizar | 17 | 22 | 0% |
| Optimización manual | 13 | 16 | 27% |
| Optimización con Gemini Code Assist | 10 | 13 | 40% |

La optimización con IA no reemplaza al compilador, pero sirve como apoyo para detectar patrones de mejora y proponer una versión más eficiente del código intermedio.

---

## Código ensamblador generado

El compilador genera un archivo `output.asm`.

Ejemplo de salida:

```asm
section .data
    a dd 0
    b dd 0
    c dd 0
    d dd 0
    t1 dd 0
    t2 dd 0

section .text
global _start

_start:
    ; a = 5
    mov eax, 5
    mov [a], eax

    ; b = 10
    mov eax, 10
    mov [b], eax

    ; t1 = a + b
    mov eax, [a]
    mov ebx, [b]
    add eax, ebx
    mov [t1], eax
```

---

## Gestión de registros y memoria

El generador de ensamblador usa una estrategia sencilla:

| Elemento | Ubicación |
|---|---|
| Variables declaradas | Segmento `.data` |
| Temporales | Segmento `.data` |
| Operaciones aritméticas | Registros EAX y EBX |
| Resultado final | Memoria |
| Condiciones | `cmp`, `setg`, `setl`, `je` |
| Saltos | Etiquetas |

El registro `EAX` se usa como acumulador principal, mientras que `EBX` se usa como registro auxiliar para segundos operandos.

Cuando una operación termina, el resultado se guarda en memoria para que pueda ser usado por instrucciones posteriores.

---

## Relación con GDG y Google

Este proyecto se relaciona con las tecnologías presentadas en el evento de Google, especialmente en el contexto de Build with AI y el uso de Gemini Code Assist.

La conexión principal está en el uso de inteligencia artificial para mejorar el proceso de desarrollo y optimización de software. En este caso, Gemini Code Assist se usó como apoyo para analizar cuádruplos, detectar operaciones redundantes y sugerir mejoras en la asignación de registros.

Esto demuestra cómo las herramientas de IA pueden apoyar tareas técnicas complejas, incluso en áreas de bajo nivel como compiladores, código intermedio y generación de ensamblador.

---

## Resultados obtenidos

Al finalizar el proyecto se obtuvo:

- Un micro-lenguaje funcional.
- Un analizador léxico.
- Un analizador sintáctico.
- Un generador de cuádruplos.
- Un optimizador manual.
- Una comparación de costos.
- Una evidencia de optimización con IA.
- Un generador de ensamblador.
- Un archivo `.asm` como código objeto.
- Una conexión documentada con GDG y Gemini Code Assist.

---

## Conclusión

El proyecto permitió implementar un pipeline básico de compilación desde el código fuente hasta una representación de bajo nivel en ensamblador.

La generación de cuádruplos permitió observar cómo las instrucciones del micro-lenguaje pueden transformarse en una representación intermedia más fácil de optimizar. La etapa de optimización redujo instrucciones innecesarias y mejoró el costo estimado de ejecución.

La integración de Gemini Code Assist permitió comparar el trabajo manual con una propuesta asistida por IA, demostrando que las herramientas inteligentes pueden apoyar en la detección de patrones de optimización y en la mejora del código objeto.

En conjunto, el proyecto demuestra la relación entre compiladores clásicos, optimización de código y tecnologías modernas de inteligencia artificial aplicadas al desarrollo de software.

---

## Autor

Proyecto desarrollado para la materia de Lenguajes y Autómatas II.

**Alumno:** Diego Romero Lizárraga  
**Proyecto:** Compilador Híbrido con IA  
**Tema:** Generación de código objeto, optimización y uso de IA
