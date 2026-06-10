export const cDataTypesSection = {
  id: "c-datatypes",
  title: "C Data Types",
  topics: [
    {
      id: "data-types",
      title: "Data Types",
      section: "C Data Types",
      content: `As explained in the Variables chapter, a variable in C must be a specified data type, and you must use a format specifier inside the printf() function to display it.

### Basic Data Types
The data type specifies the size and type of information the variable will store. In this tutorial, we will focus on the most basic ones:

| Data Type | Size | Description | Example |
| :--- | :--- | :--- | :--- |
| int | 2 or 4 bytes | Stores whole numbers, without decimals | 1 |
| float | 4 bytes | Stores fractional numbers, containing one or more decimals. Sufficient for storing 6-7 decimal digits | 1.99 |
| double | 8 bytes | Stores fractional numbers, containing one or more decimals. Sufficient for storing 15 decimal digits | 1.99 |
| char | 1 byte | Stores a single character/letter/number, or ASCII values | 'A' |

### Basic Format Specifiers
There are different format specifiers for each data type. Here are some of them:

| Format Specifier | Data Type |
| :--- | :--- |
| %d or %i | int |
| %f or %F | float |
| %lf | double |
| %c | char |
| %s | Used for strings (text), which you will learn more about in a later chapter |`,
      codeSnippet: `#include <stdio.h>

int main() {
  // Create variables
  int myNum = 5;             // Integer (whole number)
  float myFloatNum = 5.99;   // Floating point number
  char myLetter = 'D';       // Character

  // Print variables
  printf("%d\\n", myNum);
  printf("%f\\n", myFloatNum);
  printf("%c\\n", myLetter);
  return 0;
}`,
      codeOutput: "5\n5.990000\nD",
      quiz: {
        question: "Which of the following is the standard size of a double variable in C?",
        options: [
          "1 byte",
          "4 bytes",
          "8 bytes",
          "16 bytes"
        ],
        correctAnswerIndex: 2,
        explanation: "A double data type reserves 8 bytes of memory, providing double the precision of a float (which takes 4 bytes)."
      }
    },
    {
      id: "char-data-types",
      title: "Characters",
      section: "C Data Types",
      content: `The char data type is used to store a single character.

The character must be surrounded by single quotes, like 'A' or 'c', and we use the %c format specifier to print it.

Alternatively, if you are familiar with ASCII, you can use ASCII values to display certain characters. Note that these values are not surrounded by quotes (''), as they are numbers.

**Tip:** A list of all ASCII values can be found in our ASCII Table Reference.

### Notes on Characters
If you try to store more than a single character, it will only print the last character.

**Note:** Don't use the char type for storing multiple characters, as it may produce errors.

To store multiple characters (or whole words), use strings (which you will learn more about in a later chapter):`,
      codeSnippet: `#include <stdio.h>

int main() {
  char myGrade = 'A';
  printf("%c\\n", myGrade);

  // Using ASCII values
  char a = 65, b = 66, c = 67;
  printf("%c", a);
  printf("%c", b);
  printf("%c\\n", c);

  // String example
  char myText[] = "Hello";
  printf("%s", myText);
  return 0;
}`,
      codeOutput: "A\nABC\nHello",
      quiz: {
        question: "What happens if you assign 'Hello' to a single char variable in C?",
        options: [
          "The compiler throws a syntax error.",
          "It prints the entire string 'Hello'.",
          "It prints only the last character 'o'.",
          "It prints a blank space."
        ],
        correctAnswerIndex: 2,
        explanation: "A char variable can only store a single byte. Assigning multiple characters to a char literal will result in only the last character being stored."
      }
    },
    {
      id: "numeric-data-types",
      title: "Numbers",
      section: "C Data Types",
      content: `Use int when you need to store a whole number without decimals, like 35 or 1000, and float or double when you need a floating point number (with decimals), like 9.99 or 3.14515.

### float vs. double
The precision of a floating point value indicates how many digits the value can have after the decimal point. The precision of float is six or seven decimal digits, while double variables have a precision of about 15 digits. Therefore, it is often safer to use double for most calculations - but note that it takes up twice as much memory as float (8 bytes vs. 4 bytes).

### Scientific Numbers
In C, you can write very large or very small floating-point numbers using scientific notation.

This is done using the letter e (or E), which stands for "times 10 to the power of".

For example, 35e3 means 35 * 10³ = 35000.

This is useful for writing numbers in a shorter way. Especially when working with scientific values or large-scale data.`,
      codeSnippet: `#include <stdio.h>

int main() {
  int myNum1 = 1000;
  float myNum2 = 5.75;
  double myNum3 = 19.99;
  
  float f1 = 35e3;   // 35 * 10^3 = 35000
  double d1 = 12E4;  // 12 * 10^4 = 120000

  printf("%d\\n", myNum1);
  printf("%f\\n", myNum2);
  printf("%lf\\n", myNum3);
  printf("%f\\n", f1);
  printf("%lf", d1);
  return 0;
}`,
      codeOutput: "1000\n5.750000\n19.990000\n35000.000000\n120000.000000",
      quiz: {
        question: "In scientific notation in C, what does the expression '12E4' evaluate to?",
        options: [
          "12",
          "1200",
          "120000",
          "1.2"
        ],
        correctAnswerIndex: 2,
        explanation: "The letter E/e denotes 'times 10 to the power of'. So 12E4 equals 12 * 10^4 = 120000."
      }
    },
    {
      id: "decimal-precision",
      title: "Decimal Precision",
      section: "C Data Types",
      content: `You have probably already noticed that if you print a floating point number, the output will show many digits after the decimal point:

If you want to remove the extra zeros (set decimal precision), you can use a dot (.) followed by a number that specifies how many digits should be shown after the decimal point:`,
      codeSnippet: `#include <stdio.h>

int main() {
  float myFloatNum = 3.5;
  double myDoubleNum = 19.99;

  printf("%f\\n", myFloatNum);   // Default will show 6 digits after the decimal point
  printf("%.1f\\n", myFloatNum); // Only show 1 digit
  printf("%.2f\\n", myFloatNum); // Only show 2 digits
  printf("%.4f\\n", myFloatNum); // Only show 4 digits
  printf("%.2lf", myDoubleNum);  // Only show 2 digits for double
  return 0;
}`,
      codeOutput: "3.500000\n3.5\n3.50\n3.5000\n19.99",
      quiz: {
        question: "Which format specifier will print a float variable showing exactly two digits after the decimal point?",
        options: [
          "%.2f",
          "%2f",
          "%f.2",
          "%lf"
        ],
        correctAnswerIndex: 0,
        explanation: "Using a dot followed by the number of decimal spaces (like %.2f) specifies the precision for printing floating point variables."
      }
    },
    {
      id: "sizeof-operator",
      title: "The sizeof Operator",
      section: "C Data Types",
      content: `We introduced in the data types chapter that the memory size of a variable varies depending on the type:

| Data Type | Size |
| :--- | :--- |
| int | 2 or 4 bytes |
| float | 4 bytes |
| double | 8 bytes |
| char | 1 byte |

The memory size refers to how much space a type occupies in the computer's memory.

To actually get the size (in bytes) of a data type or variable, use the **sizeof** operator.

Note that we use the \`%zu\` format specifier to print the output of the \`sizeof\` operator.`,
      codeSnippet: `#include <stdio.h>

int main() {
  int myInt;
  float myFloat;
  double myDouble;
  char myChar;

  printf("%zu\\n", sizeof(myInt));
  printf("%zu\\n", sizeof(myFloat));
  printf("%zu\\n", sizeof(myDouble));
  printf("%zu\\n", sizeof(myChar));
  return 0;
}`,
      codeOutput: "4\n4\n8\n1",
      quiz: {
        question: "Which format specifier is recommended when printing the size returned by the sizeof operator in C?",
        options: [
          "%d",
          "%f",
          "%zu",
          "%s"
        ],
        correctAnswerIndex: 2,
        explanation: "The sizeof operator returns a size_t value, which should be printed using the %zu format specifier."
      }
    }
  ]
};
