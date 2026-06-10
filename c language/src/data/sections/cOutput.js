export const cOutputSection = {
  id: "c-output",
  title: "C Output (Print Text)",
  topics: [
    {
      id: "output-print-text",
      title: "Output (Print Text)",
      section: "C Output (Print Text)",
      content: `To output values or print text in C, you can use the \`printf()\` function:

### Double Quotes
When you want to print text, the text must be wrapped in double quotes \`""\`.

If you forget the double quotes, an error occurs:
\`printf("This sentence will work!");\`
\`printf(This sentence will produce an error.);\`

**Tip:** If you see strange error messages, check that your text starts and ends with double quotes.

### Many printf() Functions
You can use as many \`printf()\` functions as you want.

However, note that it does not insert a new line at the end of the output:`,
      codeSnippet: `#include <stdio.h>

int main() {
  printf("Hello World! ");
  printf("I am learning C. ");
  printf("And it is awesome!");
  return 0;
}`,
      codeOutput: "Hello World! I am learning C. And it is awesome!",
      quiz: {
        question: "Which function is used in C to output values or print text to the screen?",
        options: [
          "print()",
          "printf()",
          "console.log()",
          "cout"
        ],
        correctAnswerIndex: 1,
        explanation: "In C, the printf() function (from stdio.h) is used to print formatted text or values to the console screen."
      }
    },
    {
      id: "c-new-lines",
      title: "New Lines",
      section: "C Output (Print Text)",
      content: `To start a new line when printing text, you can use the \`\\n\` character:

You can also print multiple lines using a single \`printf()\` function. However, this could make the code harder to read:

**Tip:** Two \`\\n\` characters in a row will create a blank line:

### What is \\n exactly?
\`\\n\` is called an escape sequence.

Escape sequences start with a backslash and represent special characters that cannot be typed directly.

In this case, \`\\n\` tells the program to move the cursor to the beginning of the next line.

Here are some other common escape sequences:
* \`\\t\` - Inserts a horizontal tab
* \`\\\\\` - Inserts a backslash character (\\)
* \`\\"\` - Inserts a double quote character (")`,
      codeSnippet: `#include <stdio.h>

int main() {
  printf("Hello World!\\n\\n");
  printf("I am learning C.\\n");
  printf("And it is awesome!");
  return 0;
}`,
      codeOutput: "Hello World!\n\nI am learning C.\nAnd it is awesome!",
      quiz: {
        question: "What is \\n in C called and what does it do?",
        options: [
          "It is a new line marker that deletes the current line.",
          "It is an escape sequence that moves the cursor to the beginning of the next line.",
          "It is a string operator that concatenates text.",
          "It is a function that clears the terminal screen."
        ],
        correctAnswerIndex: 1,
        explanation: "\\n is an escape sequence representing a newline, which advances the print output position to the start of the next line."
      }
    }
  ]
};
