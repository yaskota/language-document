export const cIfElseSection = {
  id: "c-ifelse",
  title: "C If...Else",
  topics: [
    {
      id: "if",
      title: "If",
      section: "C If...Else",
      content: `You already know that C supports familiar comparison conditions from mathematics, such as:
* Less than: \`a < b\`
* Less than or equal to: \`a <= b\`
* Greater than: \`a > b\`
* Greater than or equal to: \`a >= b\`
* Equal to: \`a == b\`
* Not equal to: \`a != b\`

You can use these conditions to perform different actions for different decisions.

C has the following conditional statements:
* Use \`if\` to specify a block of code to be executed, if a specified condition is true
* Use \`else\` to specify a block of code to be executed, if the same condition is false
* Use \`else if\` to specify a new condition to test, if the first condition is false
* Use \`switch\` to specify many alternative blocks of code to be executed

### The if Statement
Use the \`if\` statement to specify a block of code to be executed if a condition is true.

### Syntax
\`if (condition) {\`
\`  // block of code to be executed if the condition is true\`
\`}\`

**Note:** **if** is written in lowercase letters. Uppercase letters (If or IF) will generate an error.

In the example below, we test two values to find out if 20 is greater than 18. If the condition is true, we print a message. We can also test variables:

### Using a Boolean Variable
Since the condition in an if statement must be either true or false, you can store the result in a boolean variable instead of writing the comparison directly:`,
      codeSnippet: `#include <stdio.h>
#include <stdbool.h>

int main() {
  if (20 > 18) {
    printf("20 is greater than 18\\n");
  }

  int x = 20;
  int y = 18;
  if (x > y) {
    printf("x is greater than y\\n");
  }

  // Using boolean variable
  bool isGreater = x > y;
  if (isGreater) {
    printf("isGreater condition is true");
  }
  return 0;
}`,
      codeOutput: "20 is greater than 18\nx is greater than y\nisGreater condition is true",
      quiz: {
        question: "Which of the following will generate a compiler error when writing an if statement?",
        options: [
          "if (x > y) { }",
          "IF (x > y) { }",
          "if (x == y) { }",
          "if (true) { }"
        ],
        correctAnswerIndex: 1,
        explanation: "C is case-sensitive. The keyword must be written in lowercase 'if'. Uppercase variants like 'IF' or 'If' are compilation errors."
      }
    },
    {
      id: "if-else",
      title: "Else",
      section: "C If...Else",
      content: `Use the \`else\` statement to specify a block of code to be executed if the condition is false.

### Syntax
\`if (condition) {\`
\`  // block of code to be executed if the condition is true\`
\`} else {\`
\`  // block of code to be executed if the condition is false\`
\`}\`

In the example below, the program checks the value of \`time\`. If it is less than 18, it prints "Good day.". Otherwise, it prints "Good evening.".

### Using a Boolean Variable
You can also store the condition in a boolean variable and use it in the if...else statement. This can make the code easier to read:`,
      codeSnippet: `#include <stdio.h>
#include <stdbool.h>

int main() {
  int time = 20;

  if (time < 18) {
    printf("Good day.\\n");
  } else {
    printf("Good evening.\\n");
  }

  // Using a boolean variable
  bool isDay = time < 18;
  if (isDay) {
    printf("Good day.");
  } else {
    printf("Good evening.");
  }
  return 0;
}`,
      codeOutput: "Good evening.\nGood evening.",
      quiz: {
        question: "Under what condition will the code inside the else block execute?",
        options: [
          "When the if condition evaluates to true (1).",
          "When the if condition evaluates to false (0).",
          "When the compiler detects a warnings level error.",
          "The else block always runs regardless of the condition."
        ],
        correctAnswerIndex: 1,
        explanation: "The else block specifies the alternative code that executes only when the primary if condition evaluates to false (0)."
      }
    },
    {
      id: "else-if",
      title: "Else If",
      section: "C If...Else",
      content: `Use the \`else if\` statement to specify a new condition to test if the first condition is false.

You can use \`else if\` to check multiple conditions, one after another.

### Syntax
\`if (condition1) {\`
\`  // block of code to be executed if condition1 is true\`
\`} else if (condition2) {\`
\`  // block of code to be executed if condition1 is false and condition2 is true\`
\`} else {\`
\`  // block of code to be executed if both conditions are false\`
\`}\`

The conditions are checked from top to bottom. As soon as one condition is true, its block of code runs, and the rest are skipped.

In the example below, we decide which message to print based on the value of \`time\`:

### Using Boolean Variables
Just like with if statements, you can store conditions in boolean variables and use them with else if:`,
      codeSnippet: `#include <stdio.h>
#include <stdbool.h>

int main() {
  int time = 16;

  if (time < 12) {
    printf("Good morning.\\n");
  } else if (time < 18) {
    printf("Good day.\\n");
  } else {
    printf("Good evening.\\n");
  }

  // Using boolean variables
  bool isMorning = time < 12;
  bool isDay = time < 18;

  if (isMorning) {
    printf("Good morning.");
  } else if (isDay) {
    printf("Good day.");
  } else {
    printf("Good evening.");
  }
  return 0;
}`,
      codeOutput: "Good day.\nGood day.",
      quiz: {
        question: "What happens if multiple conditions in an if...else if chain evaluate to true?",
        options: [
          "All matching blocks are executed in parallel.",
          "Only the first true condition's block is executed, and the rest are skipped.",
          "The compiler throws a duplicate condition error.",
          "Only the last true condition's block is executed."
        ],
        correctAnswerIndex: 1,
        explanation: "Conditions in an if...else if chain are checked sequentially from top to bottom. The first block with a true condition runs, and the compiler skips the remaining statements."
      }
    },
    {
      id: "nested-if",
      title: "Nested If",
      section: "C If...Else",
      content: `You can also place an if statement inside another if. This is called a nested if statement.

A nested if lets you check for a condition only if another condition is already true.

### Syntax
\`if (condition1) {\`
\`  // code to run if condition1 is true\`
\`  if (condition2) {\`
\`    // code to run if both condition1 and condition2 are true\`
\`  }\`
\`}\`

In the example below, we first check if \`x\` is greater than 10. If it is, we then check if \`y\` is greater than 20:`,
      codeSnippet: `#include <stdio.h>

int main() {
  int x = 15;
  int y = 25;

  if (x > 10) {
    printf("x is greater than 10\\n");

    // Nested if
    if (y > 20) {
      printf("y is also greater than 20");
    }
  }
  return 0;
}`,
      codeOutput: "x is greater than 10\ny is also greater than 20",
      quiz: {
        question: "When will the inner block of a nested if statement execute?",
        options: [
          "If the inner condition is true, regardless of the outer one.",
          "Only when both the outer if condition and the inner if condition are true.",
          "When the outer condition is false and the inner is true.",
          "Whenever the outer condition is true."
        ],
        correctAnswerIndex: 1,
        explanation: "For the nested inner if statement to execute, its parent (outer) if statement must evaluate to true first, followed by the inner condition evaluating to true."
      }
    },
    {
      id: "logical-operators-conditions",
      title: "Logical Operators in Conditions",
      section: "C If...Else",
      content: `You can combine or reverse conditions using logical operators. These work together with if, else, and else if to build more complex decisions.
* **&& (AND)** - all conditions must be true
* **|| (OR)** - at least one condition must be true
* **! (NOT)** - reverses a condition (true to false, false to true)

### AND (&&)
Use AND (&&) when both conditions must be true:
\`if (a > b && c > a) { ... }\`

### OR (||)
Use OR (||) when at least one of the conditions can be true:
\`if (a > b || a > c) { ... }\`

### NOT (!)
The NOT operator (!) reverses a condition. If a condition is true, ! makes it false. If it is false, ! makes it true.
This is useful when you want to check that something is not the case:
\`if (!(a > b)) { ... }\``,
      codeSnippet: `#include <stdio.h>

int main() {
  int a = 200;
  int b = 33;
  int c = 500;

  if (a > b && c > a) {
    printf("Both conditions are true (AND)\\n");
  }

  if (a > b || a > c) {
    printf("At least one condition is true (OR)\\n");
  }

  int valA = 33;
  int valB = 200;
  if (!(valA > valB)) { 
    printf("valA is NOT greater than valB (NOT)");
  }
  return 0;
}`,
      codeOutput: "Both conditions are true (AND)\nAt least one condition is true (OR)\nvalA is NOT greater than valB (NOT)",
      quiz: {
        question: "Which expression represents: run code if x is between 10 and 20 inclusive?",
        options: [
          "if (x >= 10 || x <= 20)",
          "if (10 <= x <= 20)",
          "if (x >= 10 && x <= 20)",
          "if (x >= 10 ! x <= 20)"
        ],
        correctAnswerIndex: 2,
        explanation: "To check if a number lies within a range, both conditions must hold. We combine them using the logical AND (&&) operator: x >= 10 && x <= 20."
      }
    }
  ]
};
