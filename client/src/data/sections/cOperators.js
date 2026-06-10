export const cOperatorsSection = {
  id: "c-operators",
  title: "C Operators",
  topics: [
    {
      id: "operators",
      title: "Operators",
      section: "C Operators",
      content: `Operators are used to perform operations on variables and values.

In the example below, we use the \`+\` operator to add together two values.

Although the \`+\` operator is often used to add together two values, it can also be used to add together a variable and a value, or a variable and another variable.

### Operator Groups
C divides the operators into the following groups:
* Arithmetic operators
* Assignment operators
* Comparison operators
* Logical operators
* Bitwise operators (advanced)`,
      codeSnippet: `#include <stdio.h>

int main() {
  int sum1 = 100 + 50;        // 150 (100 + 50)
  int sum2 = sum1 + 250;      // 400 (150 + 250)
  int sum3 = sum2 + sum2;     // 800 (400 + 400)

  printf("sum1: %d\\n", sum1);
  printf("sum2: %d\\n", sum2);
  printf("sum3: %d", sum3);
  return 0;
}`,
      codeOutput: "sum1: 150\nsum2: 400\nsum3: 800",
      quiz: {
        question: "Which of the following describes what operators do in C?",
        options: [
          "They declare new variables in memory.",
          "They perform operations on variables and values.",
          "They compile C source code files.",
          "They comment out lines of instructions."
        ],
        correctAnswerIndex: 1,
        explanation: "Operators are special symbols used to perform operations (like arithmetic, comparisons, or logic) on values and variables."
      }
    },
    {
      id: "arithmetic-operators",
      title: "Arithmetic Operators",
      section: "C Operators",
      content: `Arithmetic operators are used to perform common mathematical operations.

| Operator | Name | Description | Example |
| :--- | :--- | :--- | :--- |
| + | Addition | Adds together two values | x + y |
| - | Subtraction | Subtracts one value from another | x - y |
| * | Multiplication | Multiplies two values | x * y |
| / | Division | Divides one value by another | x / y |
| % | Modulus | Returns the division remainder | x % y |
| ++ | Increment | Increases the value of a variable by 1 | ++x |
| -- | Decrement | Decreases the value of a variable by 1 | --x |

### Integer Division Warning
When dividing two integers in C, the result will also be an integer. For example, 10 / 3 gives 3.

If you want a decimal result, use float or double values, like 10.0 / 3.`,
      codeSnippet: `#include <stdio.h>

int main() {
  int x = 10;
  int y = 3;

  printf("Addition: %d\\n", x + y);
  printf("Subtraction: %d\\n", x - y);
  printf("Multiplication: %d\\n", x * y);
  printf("Integer Division: %d\\n", x / y);
  printf("Modulus: %d\\n", x % y);

  double c = 10.0;
  double d = 3.0;
  printf("Decimal Division: %f\\n", c / d);

  int z = 5;
  ++z;
  printf("Increment: %d\\n", z);
  --z;
  printf("Decrement: %d", z);
  return 0;
}`,
      codeOutput: "Addition: 13\nSubtraction: 7\nMultiplication: 30\nInteger Division: 3\nModulus: 1\nDecimal Division: 3.333333\nIncrement: 6\nDecrement: 5",
      quiz: {
        question: "What is the result of the division expression (10 / 4) in C?",
        options: [
          "2.5",
          "2",
          "3",
          "Error"
        ],
        correctAnswerIndex: 1,
        explanation: "Dividing two integers in C performs integer division, which truncates the fractional part. 10 / 4 results in 2."
      }
    },
    {
      id: "assignment-operators",
      title: "Assignment Operators",
      section: "C Operators",
      content: `Assignment operators are used to assign values to variables.

In the example below, we use the assignment operator (\`=\`) to assign the value 10 to a variable called x:
\`int x = 10;\`

The addition assignment operator (\`+=\`) adds a value to a variable:
\`x += 5;\`

### List of Assignment Operators
Here is a list of common assignment operators in C:

| Operator | Example | Same As |
| :--- | :--- | :--- |
| = | x = 5 | x = 5 |
| += | x += 3 | x = x + 3 |
| -= | x -= 3 | x = x - 3 |
| *= | x *= 3 | x = x * 3 |
| /= | x /= 3 | x = x / 3 |
| %= | x %= 3 | x = x % 3 |
| &= | x &= 3 | x = x & 3 |
| \|= | x \|= 3 | x = x \| 3 |
| ^= | x ^= 3 | x = x ^ 3 |
| >>= | x >>= 3 | x = x >> 3 |
| <<= | x <<= 3 | x = x << 3 |`,
      codeSnippet: `#include <stdio.h>

int main() {
  int x = 10;
  x += 5; // x = x + 5
  printf("After +=: %d\\n", x);

  x -= 3; // x = x - 3
  printf("After -=: %d", x);
  return 0;
}`,
      codeOutput: "After +=: 15\nAfter -=: 12",
      quiz: {
        question: "If int x = 10; what is the value of x after executing x *= 3;?",
        options: [
          "10",
          "13",
          "30",
          "3"
        ],
        correctAnswerIndex: 2,
        explanation: "x *= 3 is equivalent to x = x * 3. With x initially 10, the new value is 10 * 3 = 30."
      }
    },
    {
      id: "comparison-operators",
      title: "Comparison Operators",
      section: "C Operators",
      content: `Comparison operators are used to compare two values (or variables). This is important in programming, because it helps us to find answers and make decisions.

The return value of a comparison is either 1 or 0, which means true (1) or false (0). These values are known as Boolean values.

### List of Comparison Operators

| Operator | Name | Example | Description |
| :--- | :--- | :--- | :--- |
| == | Equal to | x == y | Returns 1 if the values are equal |
| != | Not equal | x != y | Returns 1 if the values are not equal |
| > | Greater than | x > y | Returns 1 if the first value is greater than the second value |
| < | Less than | x < y | Returns 1 if the first value is less than the second value |
| >= | Greater than or equal to | x >= y | Returns 1 if the first value is greater than, or equal to, the second value |
| <= | Less than or equal to | x <= y | Returns 1 if the first value is less than, or equal to, the second value |

### Real-World Examples
Comparison operators are often used in conditions, such as checking if a person is old enough to vote:
* Checking if age is old enough to vote (age >= 18)
* Checking if a password is long enough (passwordLength >= 8)`,
      codeSnippet: `#include <stdio.h>

int main() {
  int x = 5;
  int y = 3;
  printf("5 > 3 returns: %d\\n", x > y); // 1 (true)

  int age = 18;
  printf("Is 18 old enough to vote? %d\\n", age >= 18); // 1 (true)
  printf("Is 18 under voting age? %d", age < 18);  // 0 (false)
  return 0;
}`,
      codeOutput: "5 > 3 returns: 1\nIs 18 old enough to vote? 1\nIs 18 under voting age? 0",
      quiz: {
        question: "What value does a comparison operator return in C if the condition evaluates to true?",
        options: [
          "The boolean value 'true'",
          "The integer value 1",
          "The integer value -1",
          "Any non-zero random value"
        ],
        correctAnswerIndex: 1,
        explanation: "In C, standard comparison operators evaluate to the integer 1 for true and 0 for false."
      }
    },
    {
      id: "logical-operators",
      title: "Logical Operators",
      section: "C Operators",
      content: `As with comparison operators, you can also test for true or false values with logical operators.

Logical operators are used to determine the logic between variables or values, by combining multiple conditions:

| Operator | Name | Example | Description |
| :--- | :--- | :--- | :--- |
| && | AND | x < 5 && x < 10 | Returns 1 if both statements are true |
| \|\| | OR | x < 5 \|\| x < 4 | Returns 1 if one of the statements is true |
| ! | NOT | !(x < 5 && x < 10) | Reverse the result, returns 0 if the result is 1 |

### Real-Life Example: Login Check
Logical operators can be used in a real situation, e.g. when checking login status and access rights:
* regular user is isLoggedIn AND NOT isAdmin: \`isLoggedIn && !isAdmin\`
* has access if isLoggedIn OR isAdmin: \`isLoggedIn \|\| isAdmin\`
* not logged in if NOT isLoggedIn: \`!isLoggedIn\``,
      codeSnippet: `#include <stdio.h>

int main() {
  int isLoggedIn = 1;
  int isAdmin = 0;

  printf("Regular user: %d\\n", isLoggedIn && !isAdmin);
  printf("Has access: %d\\n", isLoggedIn || isAdmin);
  printf("Not logged in: %d", !isLoggedIn);
  return 0;
}`,
      codeOutput: "Regular user: 1\nHas access: 1\nNot logged in: 0",
      quiz: {
        question: "Which logical operator returns 1 only if BOTH conditions on its sides are true?",
        options: [
          "|| (OR)",
          "&& (AND)",
          "! (NOT)",
          "& (Bitwise AND)"
        ],
        correctAnswerIndex: 1,
        explanation: "The logical AND operator (&&) evaluates to true (1) if and only if both operands are true."
      }
    },
    {
      id: "operator-precedence",
      title: "Operator Precedence",
      section: "C Operators",
      content: `When a calculation contains more than one operator, C follows order of operations rules to decide which part to calculate first.

For example, multiplication happens before addition:
\`2 + 3 * 4\` evaluates to \`2 + 12 = 14\`

### Parentheses
If you want the addition to happen first, you must use parentheses:
\`(2 + 3) * 4\` evaluates to \`5 * 4 = 20\`

**Tip:** Always use parentheses \`()\` if you want to make sure the calculation is done in the order you expect. It also makes your code easier to read.

### Order of Operations
Here are some common operators in C, from highest to lowest priority:
1. \`()\` - Parentheses
2. \`*\`, \`/\`, \`%\` - Multiplication, Division, Modulus
3. \`+\`, \`-\` - Addition, Subtraction
4. \`>\`, \`<\`, \`>=\`, \`<=\` - Comparison
5. \`==\`, \`!=\` - Equality
6. \`&&\` - Logical AND
7. \`||\` - Logical OR
8. \`=\` - Assignment

Note: Subtraction and addition are done from left to right, unless you add parentheses.`,
      codeSnippet: `#include <stdio.h>

int main() {
  int result1 = 2 + 3 * 4;     // 14
  int result2 = (2 + 3) * 4;   // 20
  int result3 = 10 - 2 + 5;    // (10 - 2) + 5 = 13
  int result4 = 10 - (2 + 5);  // 10 - 7 = 3

  printf("result1: %d\\n", result1);
  printf("result2: %d\\n", result2);
  printf("result3: %d\\n", result3);
  printf("result4: %d", result4);
  return 0;
}`,
      codeOutput: "result1: 14\nresult2: 20\nresult3: 13\nresult4: 3",
      quiz: {
        question: "What is the value of the expression '5 + 10 * 2' in C?",
        options: [
          "30",
          "25",
          "17",
          "20"
        ],
        correctAnswerIndex: 1,
        explanation: "Multiplication (*) has higher precedence than addition (+). So 10 * 2 is done first (20), then 5 is added, resulting in 25."
      }
    }
  ]
};
