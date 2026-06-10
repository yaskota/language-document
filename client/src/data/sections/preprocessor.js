export const preprocessorSection = {
  id: "preprocessor",
  title: "Preprocessor & Macros",
  topics: [
    {
      id: "preprocessor-directives",
      title: "Preprocessor & Macros",
      section: "Preprocessor & Macros",
      content: `In C, the preprocessor runs before the actual compilation begins. It handles importing header files, conditional compilation, and defining macros.

Preprocessor commands begin with a \`#\` symbol and are called **directives**.

### #include: Include Header Files
The \`#include\` directive tells the compiler to insert the contents of another file into your source code.
* **Angle Brackets (\`< >\`):** Used for standard libraries (e.g. \`<stdio.h>\`). The compiler searches in standard system directories.
* **Double Quotes (\`" "\`):** Used for your own custom headers (e.g. \`"calc.h"\`). The compiler searches first in the current working directory.

### #define: Create a Macro
A macro is a name that represents a value (like \`PI\`) or a piece of code, defined using the \`#define\` directive. 
Before compilation, the preprocessor replaces every occurrence of the macro name with its defined replacement text.
* **Constants:** \`#define PI 3.14\`
* **Parameterized Macros:** Macros can accept arguments like functions:
  \`#define SQUARE(x) ((x) * (x))\`
  *Always surround macro parameters and overall expressions in parentheses to avoid unexpected order-of-operation evaluation errors.*`,
      codeSnippet: `#include <stdio.h>

// Define macro constants
#define PI 3.14159

// Define parameterized macro
#define SQUARE(x) ((x) * (x))

int main() {
  printf("Value of PI: %.5f\\n", PI);
  
  int val = 4;
  printf("Square of %d: %d\\n", val, SQUARE(val));
  
  // Demonstrating the necessity of parentheses in macro expressions
  // SQUARE(2 + 2) expands to ((2 + 2) * (2 + 2)) = 16
  printf("Square of 2 + 2: %d\\n", SQUARE(2 + 2));

  return 0;
}`,
      codeOutput: "Value of PI: 3.14159\nSquare of 4: 16\nSquare of 2 + 2: 16",
      quiz: {
        question: "What does the preprocessor do when it encounters '#define MAX_SIZE 100' in a C program?",
        options: [
          "It allocates 100 bytes of dynamic memory.",
          "It replaces all occurrences of the text 'MAX_SIZE' with '100' before compilation.",
          "It creates a static variable of type int named MAX_SIZE.",
          "It registers a CPU registry for fast access."
        ],
        correctAnswerIndex: 1,
        explanation: "#define is a text-replacement directive. The preprocessor literally swaps the label 'MAX_SIZE' for the text '100' before passing the code to the compiler."
      }
    }
  ]
};
