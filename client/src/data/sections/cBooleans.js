export const cBooleansSection = {
  id: "c-booleans-section",
  title: "C Booleans",
  topics: [
    {
      id: "c-booleans",
      title: "Booleans",
      section: "C Booleans",
      content: `Very often, in programming, you will need a data type that can only have one of two values, like:
* YES / NO
* ON / OFF
* TRUE / FALSE

For this, C has a \`bool\` data type, which is known as booleans. Booleans represent one of two values: \`true\` or \`false\`.

### Boolean Variables
In C, the \`bool\` type is not a built-in data type, like \`int\` or \`char\`. It was introduced in C99, and you must include the following header file to use it:
\`#include <stdbool.h>\`

A boolean variable is declared with the \`bool\` keyword and can take the values \`true\` or \`false\`:
\`bool isProgrammingFun = true;\`
\`bool isFishTasty = false;\`

Before trying to print the boolean variables, you should know that boolean values are returned as integers:
* **1** (or any other number that is not 0) represents true
* **0** represents false

Therefore, you can use the \`%d\` format specifier to print a boolean value:

### Comparing Values and Variables
Comparing values are useful in programming, because they help us to find answers and make decisions.

For example, you can use a comparison operator, such as the greater than (\`>\`) operator, to compare two values:
\`printf("%d", 10 > 9); // Prints 1 (true), because 10 is greater than 9\`

In C, comparisons return 1 (true) or 0 (false).

You can also compare two variables:

In the example below, we use the equal to (\`==\`) operator to compare different values:
\`printf("%d", 10 == 10); // Prints 1 (true)\`
\`printf("%d", 10 == 15); // Prints 0 (false)\`

You are not limited to comparing numbers. You can also compare boolean variables:

Remember to include the \`<stdbool.h>\` header file when working with \`bool\` variables.

### Storing Comparison Results
You can also store the result of a comparison in a \`bool\` variable:`,
      codeSnippet: `#include <stdio.h>
#include <stdbool.h> // Required for boolean variables

int main() {
  // Create boolean variables
  bool isProgrammingFun = true;
  bool isFishTasty = false;

  // Print boolean values
  printf("isProgrammingFun: %d\\n", isProgrammingFun); // 1
  printf("isFishTasty: %d\\n", isFishTasty);        // 0

  // Comparing values and variables
  int x = 10;
  int y = 9;
  printf("x > y: %d\\n", x > y); // 1

  // Compare boolean variables
  bool isHamburgerTasty = true;
  bool isPizzaTasty = true;
  printf("Hamburgers == Pizza? %d\\n", isHamburgerTasty == isPizzaTasty); // 1

  // Storing comparison results
  bool isGreater = x > y;
  printf("isGreater stored: %d", isGreater); // 1
  return 0;
}`,
      codeOutput: "isProgrammingFun: 1\nisFishTasty: 0\nx > y: 1\nHamburgers == Pizza? 1\nisGreater stored: 1",
      quiz: {
        question: "Which header file must be included in a C program to use the 'bool' type and 'true'/'false' values?",
        options: [
          "<stdio.h>",
          "<boolean.h>",
          "<stdbool.h>",
          "No header file is needed"
        ],
        correctAnswerIndex: 2,
        explanation: "In C, the boolean 'bool' type and keywords 'true'/'false' were introduced in C99 and require including the '<stdbool.h>' header."
      }
    },
    {
      id: "booleans-real-life",
      title: "Real Life Example",
      section: "C Booleans",
      content: `Let's use booleans in a real-life example where we want to find out if a person is old enough to vote.

In the example below, we use the \`>=\` comparison operator to find out if the age (25) is greater than OR equal to the voting age limit, which is set to 18:

An even better approach would be to wrap the code above in an \`if...else\` statement, so we can perform different actions depending on the result:

Output "Old enough to vote!" if myAge is greater than or equal to 18. Otherwise output "Not old enough to vote.".`,
      codeSnippet: `#include <stdio.h>
#include <stdbool.h>

int main() {
  int myAge = 25;
  int votingAge = 18;

  // Simple boolean output
  printf("Can vote? %d\\n", myAge >= votingAge); // Returns 1 (true)

  // Using if...else for decision making
  if (myAge >= votingAge) {
    printf("Old enough to vote!");
  } else {
    printf("Not old enough to vote.");
  }
  return 0;
}`,
      codeOutput: "Can vote? 1\nOld enough to vote!",
      quiz: {
        question: "What is output by the comparison expression (myAge >= votingAge) in printf if myAge is 16 and votingAge is 18?",
        options: [
          "1",
          "0",
          "true",
          "false"
        ],
        correctAnswerIndex: 1,
        explanation: "Since 16 is not greater than or equal to 18, the comparison evaluates to false, which C prints as the integer 0."
      }
    }
  ]
};
