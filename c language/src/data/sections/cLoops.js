export const cLoopsSection = {
  id: "c-loops",
  title: "C Loops",
  topics: [
    {
      id: "while-loop",
      title: "while loop",
      section: "C Loops",
      content: `Loops can execute a block of code as long as a specified condition is true.

Loops are handy because they save time, reduce errors, and make code more readable.

### While Loop
The \`while\` loop repeats a block of code as long as a specified condition is true:

### Syntax
\`while (condition) {\`
\`  // code block to be executed\`
\`}\`

In the example below, the code in the loop will run, over and over again, as long as a variable (\`i\`) is less than 5.

**Note:** Do not forget to increase the variable used in the condition (\`i++\`), otherwise the loop will never end!

Do you wonder why we use the letter \`i\` as a variable name? It's a counter variable and a common choice in simple loops because it's short, traditional, and stands for "index" or "iterator".

### Countdown Example
You can also use a while loop to count down. This example counts from 3 to 1, and then prints "Happy New Year!!" at the end.

### While Loop With False Condition
In the previous examples, the condition was true at the start, so the loop ran one or more times. But if the condition is false at the beginning, the code inside the loop will never run.`,
      codeSnippet: `#include <stdio.h>

int main() {
  // Example 1: Count up from 0 to 4
  int i = 0;
  while (i < 5) {
    printf("%d\\n", i);
    i++;
  }

  // Example 2: Count down from 3 to 1
  printf("\\nCountdown:\\n");
  int countdown = 3;
  while (countdown > 0) {
    printf("%d\\n", countdown);
    countdown--;
  }
  printf("Happy New Year!!\\n");

  // Example 3: False condition from the start
  printf("\\nFalse Condition (nothing should print below):\\n");
  int val = 10;
  while (val < 5) {
    printf("This will never be printed\\n");
    val++;
  }
  return 0;
}`,
      codeOutput: "0\n1\n2\n3\n4\n\nCountdown:\n3\n2\n1\nHappy New Year!!\n\nFalse Condition (nothing should print below):",
      quiz: {
        question: "What happens if you forget to increment/update the loop counter variable inside a while loop?",
        options: [
          "A compilation error occurs.",
          "The loop will execute exactly once.",
          "An infinite loop is created, and the program never ends.",
          "The condition automatically updates itself."
        ],
        correctAnswerIndex: 2,
        explanation: "If the loop condition remains true because the counter variable is never updated, the loop will run indefinitely (infinite loop)."
      }
    },
    {
      id: "do-while-loop",
      title: "do-while loop",
      section: "C Loops",
      content: `The \`do/while\` loop is a variant of the \`while\` loop. This loop will execute the code block once, before checking if the condition is true, then it will repeat the loop as long as the condition is true.

### Syntax
\`do {\`
\`  // code block to be executed\`
\`} while (condition);\`

The loop will always be executed at least once, even if the condition is false, because the code block is executed before the condition is tested.

**Note:** Do not forget to increase the variable used in the condition, otherwise the loop will never end!

### Condition is False from the Start
In the example below, the variable \`i\` starts at 10, so the condition \`i < 5\` is false immediately - yet the do/while loop still runs once.

### Summary
The do/while loop always runs at least once, even if the condition is already false. This is different from a regular while loop, which would skip the loop entirely if the condition is false at the start.

This behavior makes do/while useful when you want to ensure something happens at least once, like showing a menu, taking user input, or running a setup block.

### Practical Example: User Input
This checks an input number repeatedly. The loop keeps asking the user to enter a positive number, and stops when the user enters 0 or a negative number.`,
      codeSnippet: `#include <stdio.h>

int main() {
  // Example 1: Regular do/while loop
  int i = 0;
  do {
    printf("%d\\n", i);
    i++;
  } while (i < 5);

  // Example 2: False condition from the start
  printf("\\nFalse condition from start:\\n");
  int val = 10;
  do {
    printf("val is %d\\n", val);
    val++;
  } while (val < 5);

  // Example 3: Take user input simulation
  printf("\\nSimulation: loops as long as number is > 0\\n");
  int number = 5;
  do {
    printf("Simulated positive number: %d\\n", number);
    number -= 2; // Decrement to simulate user changing values
  } while (number > 0);
  return 0;
}`,
      codeOutput: "0\n1\n2\n3\n4\n\nFalse condition from start:\nval is 10\n\nSimulation: loops as long as number is > 0\nSimulated positive number: 5\nSimulated positive number: 3\nSimulated positive number: 1",
      quiz: {
        question: "How does a do/while loop differ from a standard while loop?",
        options: [
          "It executes the loop body at least once before evaluating the condition.",
          "It checks the condition first before running the loop body.",
          "It does not allow the use of counter variables.",
          "It runs the code only if the condition evaluates to false."
        ],
        correctAnswerIndex: 0,
        explanation: "A do/while loop evaluates the condition at the end of the loop, which guarantees that the code block inside executes at least once."
      }
    },
    {
      id: "for-loop",
      title: "for loop",
      section: "C Loops",
      content: `When you know exactly how many times you want to loop through a block of code, use the \`for\` loop instead of a \`while\` loop:

### Syntax
\`for (expression 1; expression 2; expression 3) {\`
\`  // code block to be executed\`
\`}\`

* **Expression 1** is executed (one time) before the execution of the code block.
* **Expression 2** defines the condition for executing the code block.
* **Expression 3** is executed (every time) after the code block has been executed.

### Print Numbers
The example below will print the numbers 0 to 4.

### Example Explained
* **Statement 1** sets a variable before the loop starts: \`int i = 0\`
* **Statement 2** defines the condition for the loop to run: \`i < 5\`. If the condition is true, the loop will start over again, if it is false, the loop will end.
* **Statement 3** increases a value each time the code block in the loop has been executed: \`i++\`

### Print Even Numbers
You can also change the update statement to increment by other values. This example prints even values between 0 and 10.

### Sum of Numbers
This example calculates the sum of numbers from 1 to 5.

### Countdown
This example prints a countdown from 5 to 1.`,
      codeSnippet: `#include <stdio.h>

int main() {
  // Example 1: Print 0 to 4
  printf("Numbers 0 to 4:\\n");
  int i;
  for (i = 0; i < 5; i++) {
    printf("%d\\n", i);
  }

  // Example 2: Print Even Numbers 0 to 10
  printf("\\nEven Numbers:\\n");
  for (i = 0; i <= 10; i = i + 2) {
    printf("%d\\n", i);
  }

  // Example 3: Sum of numbers 1 to 5
  printf("\\nSum Calculation:\\n");
  int sum = 0;
  for (i = 1; i <= 5; i++) {
    sum = sum + i;
  }
  printf("Sum is %d\\n", sum);

  // Example 4: Countdown 5 to 1
  printf("\\nCountdown:\\n");
  for (i = 5; i > 0; i--) {
    printf("%d\\n", i);
  }
  return 0;
}`,
      codeOutput: "Numbers 0 to 4:\n0\n1\n2\n3\n4\n\nEven Numbers:\n0\n2\n4\n6\n8\n10\n\nSum Calculation:\nSum is 15\n\nCountdown:\n5\n4\n3\n2\n1",
      quiz: {
        question: "Which expression in the 'for' loop syntax is evaluated before each loop iteration to determine if the loop should continue?",
        options: [
          "Expression 1 (initialization)",
          "Expression 2 (condition)",
          "Expression 3 (update)",
          "None of the expressions"
        ],
        correctAnswerIndex: 1,
        explanation: "Expression 2 defines the conditional check that is evaluated before each loop iteration. If it evaluates to true (non-zero), the loop body runs."
      }
    },
    {
      id: "nested-loops",
      title: "Nested Loops",
      section: "C Loops",
      content: `It is also possible to place a loop inside another loop. This is called a nested loop.

The "inner loop" will be executed one time for each iteration of the "outer loop".

### Syntax Concept
\`for (initialization; condition; update) {\`
\`  // Outer loop block\`
\`  for (initialization; condition; update) {\`
\`    // Inner loop block\`
\`  }\`
\`}\`

### Multiplication Table Example
Nested loops are commonly used to handle multi-dimensional grids, coordinates, matrices, and tables. Here is a simple multiplication table generator for numbers 1 to 3.`,
      codeSnippet: `#include <stdio.h>

int main() {
  // Example 1: Nested Loops printout
  int i, j;
  for (i = 1; i <= 2; ++i) {
    printf("Outer: %d\\n", i);
    for (j = 1; j <= 3; ++j) {
      printf(" Inner: %d\\n", j);
    }
  }

  // Example 2: Multiplication Table (1 to 3)
  printf("\\nMultiplication Table (1 to 3):\\n");
  for (i = 1; i <= 3; i++) {
    for (j = 1; j <= 3; j++) {
      printf("%d ", i * j);
    }
    printf("\\n");
  }
  return 0;
}`,
      codeOutput: "Outer: 1\n Inner: 1\n Inner: 2\n Inner: 3\nOuter: 2\n Inner: 1\n Inner: 2\n Inner: 3\n\nMultiplication Table (1 to 3):\n1 2 3 \n2 4 6 \n3 6 9 ",
      quiz: {
        question: "If the outer loop runs 3 times and the inner loop runs 4 times for each outer iteration, how many total times does the inner loop body execute?",
        options: [
          "7 times",
          "12 times",
          "4 times",
          "1 time"
        ],
        correctAnswerIndex: 1,
        explanation: "The inner loop executes fully for each iteration of the outer loop. So, 3 outer iterations * 4 inner iterations = 12 total runs."
      }
    },
    {
      id: "break-continue",
      title: "Break and Continue",
      section: "C Loops",
      content: `The \`break\` statement is used to jump out of a loop or a switch statement.

The \`continue\` statement skips one iteration in the loop if a specified condition occurs, and continues with the next iteration.

### Summary
* **break** = stops the loop completely and transfers control out of the loop block.
* **continue** = skips the rest of the current iteration block, but keeps looping.

### Combining Break and Continue
You can combine both keywords in the same loop block to handle complex traversal conditions. This example skips printing 2 and stops the loop at 4.

### Break and Continue in While Loop
You can also use both statements in a \`while\` loop.

**Caution:** When using \`continue\` inside a \`while\` loop, you must increment the counter variable before calling \`continue\`, otherwise the loop will result in an infinite loop!`,
      codeSnippet: `#include <stdio.h>

int main() {
  int i;

  // Example 1: Break in for loop
  printf("Break in for loop (stops at 4):\\n");
  for (i = 0; i < 10; i++) {
    if (i == 4) {
      break;
    }
    printf("%d\\n", i);
  }

  // Example 2: Continue in for loop (skips 4)
  printf("\\nContinue in for loop (skips 4):\\n");
  for (i = 0; i < 10; i++) {
    if (i == 4) {
      continue;
    }
    printf("%d\\n", i);
  }

  // Example 3: Combine break and continue (skips 2, stops at 4)
  printf("\\nCombined break/continue (skips 2, stops at 4):\\n");
  for (i = 0; i < 6; i++) {
    if (i == 2) {
      continue;
    }
    if (i == 4) {
      break;
    }
    printf("%d\\n", i);
  }

  // Example 4: Break in while loop
  printf("\\nBreak in while loop (stops at 4):\\n");
  int w1 = 0;
  while (w1 < 10) {
    if (w1 == 4) {
      break;
    }
    printf("%d\\n", w1);
    w1++;
  }

  // Example 5: Continue in while loop (skips 4)
  printf("\\nContinue in while loop (skips 4):\\n");
  int w2 = 0;
  while (w2 < 10) {
    if (w2 == 4) {
      w2++; // MANDATORY: Increment before continue to prevent infinite loop
      continue;
    }
    printf("%d\\n", w2);
    w2++;
  }
  return 0;
}`,
      codeOutput: "Break in for loop (stops at 4):\n0\n1\n2\n3\n\nContinue in for loop (skips 4):\n0\n1\n2\n3\n5\n6\n7\n8\n9\n\nCombined break/continue (skips 2, stops at 4):\n0\n1\n3\n\nBreak in while loop (stops at 4):\n0\n1\n2\n3\n\nContinue in while loop (skips 4):\n0\n1\n2\n3\n5\n6\n7\n8\n9",
      quiz: {
        question: "What is the consequence of calling 'continue' in a while loop before incrementing the loop control counter variable?",
        options: [
          "The program compiles but terminates immediately.",
          "The control counter automatically increments by default.",
          "An infinite loop is created because the counter is never updated.",
          "The compiler flags it as a syntax error."
        ],
        correctAnswerIndex: 2,
        explanation: "Since continue skips all code below it in the loop body, if the counter increment resides below the continue call, the counter is never updated and the loop condition stays true indefinitely."
      }
    }
  ]
};
