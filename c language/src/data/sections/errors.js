export const errorsSection = {
  id: "errors",
  title: "Errors & Debugging",
  topics: [
    {
      id: "c-errors",
      title: "C Errors",
      section: "Errors & Debugging",
      content: `Even experienced C developers make mistakes. The key is learning how to spot and fix them!

### Common Compile-Time Errors
Compile-time errors are syntax or type mistakes that prevent your program from compiling in the first place:
1. **Missing Semicolon:** Failing to end a statement.
   * *Result:* \`error: expected ',' or ';' before 'printf'\`
2. **Undeclared Variables:** Referencing variables before declaring them.
   * *Result:* \`error: 'myVar' undeclared\`
3. **Mismatched Types:** Assigning mismatched structures (e.g., assigning a string literal directly to an integer).
   * *Result:* \`error: initialization makes integer from pointer without a cast\`

### Common Runtime Errors
Runtime errors occur when the program compiles successfully but crashes, halts, or behaves unexpectedly during execution:
1. **Division by Zero:** Dividing an integer by zero.
2. **Out-of-Bounds Array Access:** Trying to access index elements outside the declared bounds.
3. **Use After Free:** Reading/writing to memory after releasing it with \`free()\`.`,
      codeSnippet: `#include <stdio.h>
#include <stdlib.h>

int main() {
  // 1. Array out of bounds demonstration
  int numbers[3] = {1, 2, 3};
  // Printing index 2 is safe
  printf("Index 2: %d\\n", numbers[2]);

  // 2. Free memory check (safe handling demonstration)
  int *ptr = malloc(sizeof(int));
  if (ptr != NULL) {
    *ptr = 10;
    free(ptr);
    // Accessing *ptr after free is undefined behavior, so we set it to NULL
    ptr = NULL;
  }
  printf("Demonstration finished safely.\\n");
  return 0;
}`,
      codeOutput: "Index 2: 3\nDemonstration finished safely.",
      quiz: {
        question: "Which of the following is a compile-time error rather than a runtime error?",
        options: [
          "Dividing an integer by a variable containing 0.",
          "Accessing array index 10 when only 5 elements are declared.",
          "Forgetting a semicolon at the end of a variable declaration.",
          "Accessing a memory block that has already been deallocated."
        ],
        correctAnswerIndex: 2,
        explanation: "A missing semicolon violates C's syntax rules and is caught by the compiler during the compilation phase, preventing a binary from being built."
      }
    },
    {
      id: "debugging-techniques",
      title: "Debugging",
      section: "Errors & Debugging",
      content: `Debugging is the process of finding and fixing errors (bugs) in your program.

### Keep Your Code Clean First
Before debugging, ensure your code is organized:
* Use proper **indentation** to keep block scopes clear.
* Give variables **meaningful names** (e.g., \`studentCount\` instead of \`sc\`).

### Common Debugging Techniques
1. **Print Debugging (\`printf\`):** Add prints at key steps to check variable values and trace program progress.
2. **Check Variable Values:** Print values to verify logic correctness (e.g., confirming whether \`x - y\` was written instead of \`x + y\`).
3. **Using a Debugger Tool:** IDEs (Visual Studio, VS Code, Code::Blocks) have interactive debuggers to set **breakpoints**, step line-by-line, and watch variables.

### Debugging with Safe Checks
Always write defensive checks to avoid crashes before they happen:
* **Division check:** Verify \`denominator != 0\` before division.
* **Index check:** Verify \`index >= 0 && index < length\` before array access.`,
      codeSnippet: `#include <stdio.h>

int main() {
  int x = 10;
  int y = 0;

  printf("--- Safe Division Check ---\\n");
  if (y != 0) {
    int z = x / y;
    printf("Result: %d\\n", z);
  } else {
    printf("Error: Division by zero avoided!\\n");
  }

  printf("\\n--- Safe Array Index Check ---\\n");
  int numbers[3] = {10, 20, 30};
  int index = 5;

  printf("Checking index = %d\\n", index);
  if (index >= 0 && index < 3) {
    printf("Value = %d\\n", numbers[index]);
  } else {
    printf("Error: Index out of bounds avoided!\\n");
  }

  return 0;
}`,
      codeOutput: "--- Safe Division Check ---\nError: Division by zero avoided!\n\n--- Safe Array Index Check ---\nChecking index = 5\nError: Index out of bounds avoided!",
      quiz: {
        question: "What is the primary benefit of print debugging using printf()?",
        options: [
          "It automatically repairs memory leaks.",
          "It is a quick, tool-independent way to trace execution flow and variable states.",
          "It makes compiled code execute faster.",
          "It compiles the source code into assembly."
        ],
        correctAnswerIndex: 1,
        explanation: "Print debugging is highly portable and requires no special tools, allowing you to output execution markers and verify states at key checkpoints."
      }
    },
    {
      id: "c-null",
      title: "C NULL",
      section: "Errors & Debugging",
      content: `\`NULL\` is a special macro value representing a pointer that does not point to any valid memory address.

### Safety Checks
Compare pointers against \`NULL\` before dereferencing them to prevent crash-causing segmentation faults:
\`if (ptr == NULL) { /* do not use! */ }\`

### Functions Returning NULL
Many standard library operations return \`NULL\` on failure:
* **\`fopen()\`**: Returns \`NULL\` if a file does not exist or cannot be opened.
* **\`malloc()\` / \`calloc()\`**: Returns \`NULL\` if system memory is fully exhausted.`,
      codeSnippet: `#include <stdio.h>
#include <stdlib.h>

int main() {
  // 1. fopen NULL check
  FILE *fptr = fopen("non_existent_file.txt", "r");
  if (fptr == NULL) {
    printf("Could not open file (fptr is NULL).\\n");
  } else {
    fclose(fptr);
  }

  // 2. malloc NULL check
  // Attempt to allocate an impossible amount of memory
  int *numbers = (int*) malloc(100000000000000ULL * sizeof(int));
  if (numbers == NULL) {
    printf("Memory allocation failed (numbers is NULL).\\n");
  } else {
    printf("Allocation succeeded!\\n");
    free(numbers);
  }

  return 0;
}`,
      codeOutput: "Could not open file (fptr is NULL).\nMemory allocation failed (numbers is NULL).",
      quiz: {
        question: "What happens if you try to read or write value contents using a pointer that contains NULL?",
        options: [
          "The value is stored in a temporary virtual registry.",
          "The compiler ignores the instruction.",
          "A runtime program crash (Segmentation Fault) occurs.",
          "The pointer is auto-allocated to the heap."
        ],
        correctAnswerIndex: 2,
        explanation: "Dereferencing a NULL pointer is a severe runtime violation because NULL points to restricted memory (address 0), causing the OS to terminate the program immediately."
      }
    },
    {
      id: "error-handling",
      title: "Error Handling",
      section: "Errors & Debugging",
      content: `Error handling allows programs to detect and respond to runtime problems without crashing.

Unlike object-oriented languages, C does not have built-in exception blocks (like \`try/catch\` or \`throw\`). Instead, C handles errors using:
1. **Return Values:** Functions return specific error flags (like \`NULL\` or \`-1\`).
2. **Global Error Codes:** The system sets a global variable \`errno\` from \`<errno.h>\` to represent the last system error.

### Detail Helpers: perror() and strerror()
You can output human-readable explanations of system failures using helper functions:
* **\`perror(message)\`**: Prints your custom message followed by a colon and the system error description.
* **\`strerror(errno)\`**: Returns a string describing the error number.`,
      codeSnippet: `#include <stdio.h>

int main() {
  FILE *f = fopen("nothing_exists.txt", "r");

  if (f == NULL) {
    // Prints "Error opening file: No such file or directory"
    perror("Error opening file");
    return 1;
  }

  fclose(f);
  return 0;
}`,
      codeOutput: "Error opening file: No such file or directory",
      quiz: {
        question: "Which standard library function prints a custom string followed by the system-generated description of the last error?",
        options: [
          "printf()",
          "perror()",
          "strcat()",
          "fclose()"
        ],
        correctAnswerIndex: 1,
        explanation: "perror() automatically queries the global errno state and prints your custom label alongside the descriptive error message (e.g., 'No such file or directory')."
      }
    },
    {
      id: "input-validation",
      title: "Input Validation",
      section: "Errors & Debugging",
      content: `Input validation checks if user inputs are correct and safe before continuing execution. Without validation, unexpected typing can crash your code or lead to severe security vulnerabilities.

### 1. Validate Number Range
Check if a numeric input is within allowed boundaries using a \`do-while\` loop. Clear leftover invalid inputs from the keyboard buffer:
\`while (getchar() != '\\n'); // Clear buffer\`

### 2. Validate Text Input
Verify that a text string buffer is not empty by examining the first character of an \`fgets()\` capture:
\`name[strcspn(name, "\\n")] = 0; // Remove newline\`
\`if (strlen(name) == 0) { /* empty */ }\`

### 3. Validate Integer Inputs
Prevent non-numeric characters (like typing letters) from corrupting variable reads by capturing inputs as a string with \`fgets()\` and parsing them via \`sscanf()\`:
\`if (sscanf(input, "%d", &number) == 1) { /* valid integer */ }\``,
      codeSnippet: `#include <stdio.h>
#include <string.h>

int main() {
  // 1. Simulation of text validation
  char name[50] = "John\\n";
  name[strcspn(name, "\\n")] = 0; // Strip newline
  
  if (strlen(name) > 0) {
    printf("Valid Name: %s\\n", name);
  }

  // 2. Simulation of integer validation from string
  char input[50] = "35\\n";
  int number;
  
  if (sscanf(input, "%d", &number) == 1) {
    printf("Valid Integer parsed: %d\\n", number);
  } else {
    printf("Invalid Integer!\\n");
  }

  return 0;
}`,
      codeOutput: "Valid Name: John\nValid Integer parsed: 35",
      quiz: {
        question: "Why is it safer to read user numbers using 'fgets() and sscanf()' instead of standard 'scanf()'?",
        options: [
          "sscanf() uses less memory than scanf().",
          "If a user enters letters, scanf() can enter an infinite loop or leave garbage in the buffer, whereas string-based parsing is isolated and safe.",
          "fgets() automatically converts strings to floats.",
          "scanf() does not support integer format specifiers."
        ],
        correctAnswerIndex: 1,
        explanation: "If a user enters alphabetic characters when scanf() expects a number, the input is left in the stream buffer, causing subsequent inputs to fail. fgets reads the entire line as a string first, avoiding stream pollution."
      }
    }
  ]
};
