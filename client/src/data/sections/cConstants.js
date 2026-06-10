export const cConstantsSection = {
  id: "c-constants",
  title: "C Constants",
  topics: [
    {
      id: "constants",
      title: "Constants",
      section: "C Constants",
      content: `Now that you have seen different types of variables in C, you should also know that sometimes you need variables that should not change.

This can be done with the \`const\` keyword, which makes a variable unchangeable and read-only.

You should always declare a variable as \`const\` when you have values that are unlikely to change:

### Notes On Constants
When you declare a constant variable, it must be assigned with a value:

Like this:
\`const int minutesPerHour = 60;\`

This however, will not work:
\`const int minutesPerHour;\`
\`minutesPerHour = 60; // error: assignment of read-only variable\``,
      codeSnippet: `#include <stdio.h>

int main() {
  const int myNum = 15;  // myNum will always be 15
  // myNum = 10;  // error: assignment of read-only variable 'myNum'
  
  const int minutesPerHour = 60;
  const int monthsInYear = 12;

  printf("Minutes per hour: %d\\n", minutesPerHour);
  printf("Months in a year: %d", monthsInYear);
  return 0;
}`,
      codeOutput: "Minutes per hour: 60\nMonths in a year: 12",
      quiz: {
        question: "Which keyword is used in C to declare a read-only variable that cannot be changed?",
        options: [
          "static",
          "read",
          "const",
          "final"
        ],
        correctAnswerIndex: 2,
        explanation: "The 'const' keyword is used to declare a constant variable, which is read-only and cannot be reassigned after declaration."
      }
    }
  ]
};
