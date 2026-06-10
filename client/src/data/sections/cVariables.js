export const cVariablesSection = {
  id: "c-variables",
  title: "C Variables",
  topics: [
    {
      id: "variables",
      title: "Variables",
      section: "C Variables",
      content: `Variables are containers for storing data values, like numbers and characters.

You can think of a variable as a named box where you keep a value that can be used later.

In C, variables must have a specific type, which tells the program what kind of data the variable can store:
* **int** - stores whole numbers (integers), such as 123 or -123
* **float** - stores numbers with decimals, such as 19.99 or -19.99
* **char** - stores a single character, such as 'a' or 'B'. Characters are surrounded by single quotes

### Declaring (Creating) Variables
To create a variable, you must specify the type and give the variable a name.

You can also assign a value at the same time:

### Syntax
\`type variableName = value;\`

Where **type** is one of the C data types (such as int), and **variableName** is the name you choose (for example x or myNum).

The equal sign \`=\` is used to assign a value to the variable.

So, to create a variable that should store a number, look at the following example:`,
      codeSnippet: `#include <stdio.h>

int main() {
  // Create a variable named myNum of type int and assign the value 15
  int myNum = 15;
  printf("%d", myNum);
  return 0;
}`,
      codeOutput: "15",
      quiz: {
        question: "Which C data type is used to store decimal values like 19.99?",
        options: [
          "int",
          "float",
          "char",
          "void"
        ],
        correctAnswerIndex: 1,
        explanation: "The float data type is used to store decimal numbers, while int is for whole numbers and char is for single characters."
      }
    },
    {
      id: "format-specifiers",
      title: "Format Specifiers",
      section: "C Variables",
      content: `Format specifiers are used together with the printf() function to print variables.

You can think of a format specifier as a placeholder that tells C what kind of value will be printed.

A format specifier always starts with a percentage sign \`%\`, followed by a letter.

For example, to output the value of an int variable, use the format specifier \`%d\` surrounded by double quotes (""), inside the printf() function:

How it works: \`%d\` tells C to expect an integer value, and myNum provides that value.

### Different Specifiers
Different data types use different format specifiers:
* \`%d\` - for integer (int)
* \`%f\` - for float (floating point decimal)
* \`%c\` - for character (char)

### Combining Text and Variables
To combine both text and a variable, separate them with a comma inside the printf() function:

### Printing Multiple Types
To print different types in a single printf() function, you can use multiple format specifiers in order:`,
      codeSnippet: `#include <stdio.h>

int main() {
  int myNum = 15;
  float myFloatNum = 5.99;
  char myLetter = 'D';

  // Print variables
  printf("Number is %d\\n", myNum);
  printf("Float is %f\\n", myFloatNum);
  printf("Letter is %c\\n", myLetter);
  
  // Combine types
  printf("My number is %d and my letter is %c", myNum, myLetter);
  return 0;
}`,
      codeOutput: "Number is 15\nFloat is 5.990000\nLetter is D\nMy number is 15 and my letter is D",
      quiz: {
        question: "Which format specifier is used to print a float variable in C?",
        options: [
          "%d",
          "%c",
          "%f",
          "%s"
        ],
        correctAnswerIndex: 2,
        explanation: "%f is used to print floating-point numbers. %d is for integers, %c is for characters, and %s is for strings."
      }
    },
    {
      id: "variable-values",
      title: "Variable Values",
      section: "C Variables",
      content: `### Change Variable Values
If you assign a new value to an existing variable, the new value will replace the old one:

**Note:** This is normal and expected. Variables are meant to change while a program runs.

### Assigning One Variable to Another
You can also assign the value of one variable to another:

### Copy Values
You can even copy values into variables that were declared earlier without a value:

### Add Variables Together
You can use mathematical operators to work with variables. For example, to add one variable to another, use the \`+\` operator:

### Updating Self
You can also update a variable using its current value:`,
      codeSnippet: `#include <stdio.h>

int main() {
  int myNum = 15;
  myNum = 10; // Overwrite value
  printf("Overwritten myNum: %d\\n", myNum);

  int x = 5;
  int y = 6;
  int sum = x + y;
  printf("Sum: %d\\n", sum);

  x = x + 1; // Update x
  printf("Updated x: %d", x);
  return 0;
}`,
      codeOutput: "Overwritten myNum: 10\nSum: 12\nUpdated x: 6",
      quiz: {
        question: "If you execute 'int x = 5; x = 10;', what is the final value stored in x?",
        options: [
          "5",
          "10",
          "15",
          "Error"
        ],
        correctAnswerIndex: 1,
        explanation: "Assigning a new value to an existing variable overwrites the old value completely."
      }
    },
    {
      id: "declare-multiple-variables",
      title: "Declare Multiple Variables",
      section: "C Variables",
      content: `To declare more than one variable of the same type, use a comma-separated list:

**Note:** All variables must be of the same type. You cannot mix types in the same declaration.

### Assigning Same Value
You can also assign the same value to multiple variables at once:`,
      codeSnippet: `#include <stdio.h>

int main() {
  // Comma-separated declarations
  int x = 5, y = 6, z = 50;
  printf("Sum of x, y, z: %d\\n", x + y + z);

  // Assign same value
  int a, b, c;
  a = b = c = 50;
  printf("Sum of a, b, c: %d", a + b + c);
  return 0;
}`,
      codeOutput: "Sum of x, y, z: 61\nSum of a, b, c: 150",
      quiz: {
        question: "Which of the following is a valid way to declare multiple variables of the same type in C?",
        options: [
          "int x = 5 y = 6;",
          "int x = 5; y = 6;",
          "int x = 5, y = 6;",
          "int x = 5 and y = 6;"
        ],
        correctAnswerIndex: 2,
        explanation: "Multiple variables of the same type can be declared in a single statement by separating them with commas."
      }
    },
    {
      id: "variable-names",
      title: "Variable Names",
      section: "C Variables",
      content: `All C variables must be identified with unique names.

These unique names are called **identifiers**.

Identifiers can be short names (like x and y) or more descriptive names (age, sum, totalVolume).

**Note:** It is recommended to use descriptive names in order to create understandable and maintainable code:

### Rules for Naming Variables
The general rules for naming variables are:
* Names can contain letters, digits and underscores
* Names must begin with a letter or an underscore (\`_\`)
* Names are case-sensitive (\`myVar\` and \`myvar\` are different variables)
* Names cannot contain whitespaces or special characters like \`!\`, \`#\`, \`%\`, etc.
* Reserved words (such as \`int\`) cannot be used as names

### Valid and Invalid Names
* **Valid:** \`age\`, \`_count\`, \`totalSum\`
* **Invalid:** \`1age\` (starts with a number), \`my-age\` (contains -), \`int\` (reserved word)

**Naming Style:** Many C programmers use camelCase (like totalScore) or underscores (like total_score). Choose one style and use it consistently.`,
      codeSnippet: `#include <stdio.h>

int main() {
  int minutesPerHour = 60;
  int m = 60; // Less descriptive
  
  printf("Minutes per hour: %d", minutesPerHour);
  return 0;
}`,
      codeOutput: "Minutes per hour: 60",
      quiz: {
        question: "Which of the following is a VALID variable name in C?",
        options: [
          "1number",
          "total_count",
          "my-value",
          "float"
        ],
        correctAnswerIndex: 1,
        explanation: "Variables cannot start with numbers, contain hyphens, or use reserved keywords like 'float'. They can contain underscores."
      }
    }
  ]
};
