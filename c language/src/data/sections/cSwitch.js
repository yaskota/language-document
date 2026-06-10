export const cSwitchSection = {
  id: "c-switch",
  title: "C Switch",
  topics: [
    {
      id: "switch-statement",
      title: "Switch Statement",
      section: "C Switch",
      content: `Instead of writing many \`if...else\` statements, you can use the \`switch\` statement.

The \`switch\` statement selects one of many code blocks to be executed.

### Syntax
\`switch (expression) {\`
\`  case x:\`
\`    // code block\`
\`    break;\`
\`  case y:\`
\`    // code block\`
\`    break;\`
\`  default:\`
\`    // code block\`
\`}\`

### How it works:
* The \`switch\` expression is evaluated once.
* The value of the expression is compared with the values of each \`case\`.
* If there is a match, the associated block of code is executed.
* The \`break\` statement breaks out of the switch block and stops the execution.
* The \`default\` statement is optional, and specifies some code to run if there is no case match.

The example below uses the weekday number to calculate the weekday name:`,
      codeSnippet: `#include <stdio.h>

int main() {
  int day = 4;

  switch (day) {
    case 1:
      printf("Monday");
      break;
    case 2:
      printf("Tuesday");
      break;
    case 3:
      printf("Wednesday");
      break;
    case 4:
      printf("Thursday");
      break;
    case 5:
      printf("Friday");
      break;
    case 6:
      printf("Saturday");
      break;
    case 7:
      printf("Sunday");
      break;
  }
  return 0;
}`,
      codeOutput: "Thursday",
      quiz: {
        question: "Which of the following is correct about the switch expression in C?",
        options: [
          "It is evaluated once and compared with each case value.",
          "It is evaluated for every case statement in the switch block.",
          "It must evaluate to a floating-point number (float or double).",
          "It is executed only if the default statement is missing."
        ],
        correctAnswerIndex: 0,
        explanation: "The switch expression is evaluated once at the beginning, and its value is compared sequentially with each case label."
      }
    },
    {
      id: "switch-break",
      title: "The break Keyword",
      section: "C Switch",
      content: `When C reaches a \`break\` keyword, it breaks out of the switch block.

This will stop the execution of more code and case testing inside the block.

When a match is found, and the job is done, it's time for a break. There is no need for more testing.

A break can save a lot of execution time because it "ignores" the execution of all the rest of the code in the switch block.`,
      codeSnippet: `#include <stdio.h>

int main() {
  int day = 2;

  switch (day) {
    case 1:
      printf("Monday\\n");
      break;
    case 2:
      printf("Tuesday\\n");
      break;
    case 3:
      printf("Wednesday\\n");
      break;
  }
  return 0;
}`,
      codeOutput: "Tuesday",
      quiz: {
        question: "Why is the break keyword important in a switch block?",
        options: [
          "It is used to restart the switch evaluation from the first case.",
          "It stops execution and breaks out of the switch block, preventing fall-through.",
          "It is used to define the default code block.",
          "It tells the compiler to optimize the switch structure."
        ],
        correctAnswerIndex: 1,
        explanation: "The break statement stops the flow of control and immediately exits the switch block, avoiding execution of subsequent case statements (fall-through)."
      }
    },
    {
      id: "switch-default",
      title: "The default Keyword",
      section: "C Switch",
      content: `The \`default\` keyword specifies some code to run if there is no case match.

**Note:** The \`default\` block is optional, but it is good practice to include it to handle unexpected input values.`,
      codeSnippet: `#include <stdio.h>

int main() {
  int day = 4;

  switch (day) {
    case 6:
      printf("Today is Saturday");
      break;
    case 7:
      printf("Today is Sunday");
      break;
    default:
      printf("Looking forward to the Weekend");
  }
  return 0;
}`,
      codeOutput: "Looking forward to the Weekend",
      quiz: {
        question: "When does the code in the default block of a switch statement execute?",
        options: [
          "It always executes at the end of the switch block regardless of match.",
          "Only when there is no matching case for the evaluated expression.",
          "When the switch expression evaluates to a negative number.",
          "When a break statement is executed inside a case block."
        ],
        correctAnswerIndex: 1,
        explanation: "The default statement runs if none of the cases match the value of the switch expression."
      }
    }
  ]
};
