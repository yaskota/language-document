export const modularProgrammingSection = {
  id: "modular-programming",
  title: "Modular Programming",
  topics: [
    {
      id: "modular-programming-basics",
      title: "Modular Programming",
      section: "Modular Programming",
      content: `Modular programming means splitting your code across multiple files. This is standard in professional software development to make code readable, maintainable, and debuggable.

### Header Files (.h) vs Source Files (.c)
* **Header Files (\`.h\`):** Contain function declarations, macro definitions, structure templates, and shared variables.
* **Source Files (\`.c\`):** Contain the actual code definitions (implementations) of the functions.

### Include Guards
To prevent the compiler from reading a header file multiple times (which triggers duplication compile errors if structs or types are defined there), use **include guards**:
\`#ifndef CALC_H\`
\`#define CALC_H\`
\`// Declarations here\`
\`#endif\`

### Compiling Multiple Files
When your program is split across multiple files, you compile all source files together using your command terminal:
\`gcc main.c calc.c -o program\``,
      codeSnippet: `// ================= calc.h =================
#ifndef CALC_H
#define CALC_H

// Function declarations (prototypes)
int add(int x, int y);
int subtract(int x, int y);

#endif

// ================= calc.c =================
#include "calc.h"

int add(int x, int y) {
  return x + y;
}

int subtract(int x, int y) {
  return x - y;
}

// ================= main.c =================
#include <stdio.h>
#include "calc.h" // Include custom header

int main() {
  printf("5 + 5 = %d\\n", add(5, 5));
  printf("6 - 4 = %d\\n", subtract(6, 4));
  return 0;
}`,
      codeOutput: "5 + 5 = 10\n6 - 4 = 2",
      quiz: {
        question: "What is the purpose of include guards (#ifndef, #define, #endif) inside header files?",
        options: [
          "To speed up program execution at runtime.",
          "To prevent compiler warnings about undeclared variables.",
          "To guarantee that header contents are only included once during compilation, avoiding duplication errors.",
          "To declare struct pointers on the heap."
        ],
        correctAnswerIndex: 2,
        explanation: "Include guards check if a unique macro (like CALC_H) is already defined. If it is, the preprocessor skips including the header again, preventing duplicate declaration errors."
      }
    }
  ]
};
