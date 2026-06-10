export const cSyntaxSection = {
  id: "basics",
  title: "C Syntax",
  topics: [
    {
      id: "structure-of-c",
      title: "Syntax",
      section: "C Syntax",
      content: `You have already seen the following code a couple of times in the first chapters. Let's break it down and understand what each part does:

### Example Explained
**Line 1:** \`#include <stdio.h>\` tells C to include a header file. This header lets us use input/output functions such as \`printf()\` (used in line 4).

Don't worry if you don't understand how \`#include <stdio.h>\` works. Just think of it as something that (almost) always appears in your program.

**Line 2:** A blank line. C ignores extra spaces and blank lines, but we use them to make the code easier to read.

**Line 3:** \`main()\` is a special function. Your program starts running here. Any code inside the curly brackets \`{}\` will be executed.

**Line 4:** \`printf()\` is a function used to output (print) text to the screen. In our example, it prints Hello World!.

**Note:** Every C statement ends with a semicolon \`;\`

**Note:** The body of \`int main()\` could also be written as:
\`int main(){printf("Hello World!");return 0;}\`

**Remember:** The compiler ignores extra spaces and new lines, but using multiple lines makes code easier to read.

**Line 5:** \`return 0\` ends the \`main()\` function and sends a value back to the operating system.

Returning 0 usually means "everything worked". You will learn more about return values later.

**Line 6:** Do not forget the closing curly bracket \`}\` to end the \`main()\` function.`,
      codeSnippet: `#include <stdio.h>

int main() {
  printf("Hello World!");
  return 0;
}`,
      codeOutput: "Hello World!",
      quiz: {
        question: "With what character must every C statement end?",
        options: [
          "A colon (:)",
          "A semicolon (;)",
          "A period (.)",
          "A comma (,)"
        ],
        correctAnswerIndex: 1,
        explanation: "Every statement in C must be terminated with a semicolon (;)."
      }
    },
    {
      id: "c-statements",
      title: "Statements",
      section: "C Syntax",
      content: `A computer program is a list of instructions that a computer follows. In C, these instructions are called statements.

The following statement tells the program to print the text Hello World! to the screen:
\`printf("Hello World!");\`

Every statement in C must end with a semicolon \`;\`.

If you forget the semicolon, the compiler will show an error and the program will not run:
\`printf("Hello World!")\`
\`error: expected ';' before 'return'\`

### Many Statements
Most C programs contain more than one statement. Statements are executed one by one, in the same order as they are written:

### Example Explained
This program contains three statements:
1. \`printf("Hello World!");\`
2. \`printf("Have a good day!");\`
3. \`return 0;\`

The first statement runs first and prints Hello World!.
Then the second statement runs and prints Have a good day!.
Finally, the last statement runs and ends the program.`,
      codeSnippet: `#include <stdio.h>

int main() {
  printf("Hello World!\\n");
  printf("Have a good day!\\n");
  return 0;
}`,
      codeOutput: "Hello World!\nHave a good day!",
      quiz: {
        question: "What happens if you omit the semicolon at the end of a C statement?",
        options: [
          "The program runs but outputs garbage values.",
          "The compiler automatically adds it during compilation.",
          "A compilation error occurs and the program will not compile.",
          "The statement is skipped during execution."
        ],
        correctAnswerIndex: 2,
        explanation: "Omitting a semicolon results in a compilation error (e.g., 'expected semicolon before...'), preventing the code from building and running."
      }
    },
    {
      id: "c-comments",
      title: "Comments",
      section: "C Syntax",
      content: `Comments can be used to explain C code and to make it more readable. It can also be used to prevent execution when testing alternative code.

### Single-line Comments
Single-line comments start with two forward slashes (\`//\`).

### Multi-line Comments
Multi-line comments start with \`/*\` and end with \`*/\`.`,
      codeSnippet: `#include <stdio.h>

int main() {
  // This is a single-line comment
  printf("Hello World!");
  /* This is a multi-line
     comment block */
  return 0;
}`,
      codeOutput: "Hello World!",
      quiz: {
        question: "Which characters are used to start a single-line comment in C?",
        options: [
          "/*",
          "#",
          "//",
          "<!--"
        ],
        correctAnswerIndex: 2,
        explanation: "Single-line comments in C begin with '//', whereas multi-line comments start with '/*' and end with '*/'."
      }
    }
  ]
};
