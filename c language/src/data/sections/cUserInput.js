export const cUserInputSection = {
  id: "c-userinput",
  title: "C User Input",
  topics: [
    {
      id: "user-input",
      title: "User Input",
      section: "C User Input",
      content: `You have already learned that \`printf()\` is used to output values in C. To get user input, you can use the \`scanf()\` function.

### Standard Input
The \`scanf()\` function takes two arguments: the format specifier of the variable (\`%d\` for integers) and the reference operator (\`&\`), which points to the memory address of the variable where the typed value should be saved.

### Multiple Inputs
The \`scanf()\` function also allows taking multiple inputs in a single statement (for example, an integer and a character).`,
      codeSnippet: `#include <stdio.h>

int main() {
  // Example 1: Single Number Input (Simulated)
  int myNum = 42; // Simulated input value
  printf("Type a number: \\n");
  // In real program: scanf("%d", &myNum);
  printf("Your number is: %d\\n\\n", myNum);

  // Example 2: Multiple Inputs (Simulated)
  int age = 25;
  char grade = 'A';
  printf("Type a number AND a character and press enter: \\n");
  // In real program: scanf("%d %c", &age, &grade);
  printf("Your number is: %d\\n", age);
  printf("Your character is: %c\\n", grade);
  return 0;
}`,
      codeOutput: "Type a number: \nYour number is: 42\n\nType a number AND a character and press enter: \nYour number is: 25\nYour character is: A",
      quiz: {
        question: "What does the reference operator (&) represent when passed to the scanf() function?",
        options: [
          "The value stored inside the variable.",
          "The memory address of where the variable is located.",
          "The data type of the input variable.",
          "A pointer to the compiler's output stream."
        ],
        correctAnswerIndex: 1,
        explanation: "The '&' operator retrieves the memory address of the variable, allowing scanf() to write the user's input directly into that memory location."
      }
    },
    {
      id: "string-input",
      title: "Take String Input",
      section: "C User Input",
      content: `You can also get a string entered by the user.

When working with strings in \`scanf()\`, you must specify the size of the string/array, but you do **not** have to use the reference operator (\`&\`).

### Limitations of scanf() for Strings
The \`scanf()\` function considers whitespace (spaces, tabs, newlines) as a terminating character. This means it can only read a single word. If you type "John Doe", it will only capture "John".

### Reading a Full Line with fgets()
To read a full line of text including spaces, use the \`fgets()\` function. It requires three arguments:
1. The string variable name.
2. The size of the string (\`sizeof(string_name)\`).
3. The input stream descriptor (\`stdin\`).`,
      codeSnippet: `#include <stdio.h>

int main() {
  // Example 1: scanf string limitation (only reads first word)
  char firstName[30] = "John"; // Simulated input
  printf("Enter your first name: \\n");
  // In real program: scanf("%s", firstName);
  printf("Hello %s\\n\\n", firstName);

  // Example 2: Reading full line with fgets
  char fullName[30] = "John Doe"; // Simulated input
  printf("Type your full name: \\n");
  // In real program: fgets(fullName, sizeof(fullName), stdin);
  printf("Hello %s", fullName);
  return 0;
}`,
      codeOutput: "Enter your first name: \nHello John\n\nType your full name: \nHello John Doe",
      quiz: {
        question: "Why is fgets() preferred over scanf() when reading full names or sentences from the user?",
        options: [
          "scanf() cannot read characters in standard C.",
          "fgets() automatically converts characters to uppercase.",
          "scanf() terminates reading at the first whitespace, while fgets() reads the entire line.",
          "fgets() does not require memory allocation."
        ],
        correctAnswerIndex: 2,
        explanation: "scanf() stops reading a string as soon as it encounters a space, tab, or newline. fgets() reads characters up to the specified size or until a newline is hit, preserving spaces."
      }
    },
    {
      id: "memory-address",
      title: "Memory Address",
      section: "C User Input",
      content: `When a variable is created in C, a memory address is assigned to it.

The memory address is the location of where the variable is stored on the computer. When we assign a value to the variable, it is stored in this memory address.

To access the memory address, use the reference operator (\`&\`).

We use the \`%p\` format specifier to print memory address values (typically displayed in hexadecimal format).`,
      codeSnippet: `#include <stdio.h>

int main() {
  int myAge = 43;
  // Prints where myAge variable is stored in RAM
  printf("Memory address of myAge: %p\\n", (void*)&myAge);
  return 0;
}`,
      codeOutput: "Memory address of myAge: 0x7ffe5367e044",
      quiz: {
        question: "Which format specifier is used to print memory address values in C?",
        options: [
          "int *",
          "%s",
          "%p",
          "%f"
        ],
        correctAnswerIndex: 2,
        explanation: "%p is the format specifier used to print pointers or memory addresses, typically in hexadecimal notation."
      }
    }
  ]
};
