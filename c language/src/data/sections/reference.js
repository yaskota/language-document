export const referenceSection = {
  id: "reference",
  title: "C Reference Sheets",
  topics: [
    {
      id: "ref-keywords",
      title: "C Keywords",
      section: "C Reference Sheets",
      content: `Here is a reference guide to all primary reserved keywords in the C programming language.

| Keyword | Description |
| :--- | :--- |
| **\`break\`** | Breaks out of a loop or a switch block |
| **\`case\`** | Marks a block of code in switch statements |
| **\`char\`** | A data type that can store a single character |
| **\`const\`** | Defines a variable or parameter as a constant (unchangeable) |
| **\`continue\`** | Continues to the next iteration of a loop |
| **\`default\`** | Specifies the default block of code in a switch statement |
| **\`do\`** | Used together with while to create a do/while loop |
| **\`double\`** | A data type that is usually 64 bits long which can store fractional numbers |
| **\`else\`** | Used in conditional statements |
| **\`enum\`** | Declares an enumerated type |
| **\`float\`** | A data type that is usually 32 bits long which can store fractional numbers |
| **\`for\`** | Creates a for loop |
| **\`goto\`** | Jumps to a line of code specified by a label |
| **\`if\`** | Makes a conditional statement |
| **\`int\`** | A data type that is usually 32 bits long which can store whole numbers |
| **\`long\`** | Ensures that an integer is at least 32 bits long (use long long for 64 bits) |
| **\`return\`** | Used to return a value from a function |
| **\`short\`** | Reduces the size of an integer to 16 bits |
| **\`signed\`** | Specifies that an int or char can represent positive and negative values |
| **\`sizeof\`** | An operator that returns the memory bytes occupied by a type or variable |
| **\`static\`** | Specifies that a variable keeps its value after its scope exits |
| **\`struct\`** | Defines a structure |
| **\`switch\`** | Selects one of many code blocks to be executed |
| **\`typedef\`** | Defines a custom type alias |
| **\`unsigned\`** | Specifies that types store only non-negative values (doubling positive bounds) |
| **\`void\`** | Indicates a function does not return a value or specifies generic type pointers |
| **\`while\`** | Creates a while loop |`,
      codeSnippet: `#include <stdio.h>

int main() {
  const int maxSpeed = 120; // const keyword
  unsigned int distance = 450; // unsigned keyword
  
  printf("Max Speed: %d\\n", maxSpeed);
  printf("Unsigned Distance: %u\\n", distance);
  printf("Size of double: %zu bytes\\n", sizeof(double)); // sizeof keyword
  
  return 0; // return keyword
}`,
      codeOutput: "Max Speed: 120\nUnsigned Distance: 450\nSize of double: 8 bytes",
      quiz: {
        question: "Which C keyword is used to specify that a variable's value cannot be modified after initialization?",
        options: [
          "static",
          "const",
          "typedef",
          "signed"
        ],
        correctAnswerIndex: 1,
        explanation: "The 'const' keyword defines a variable as read-only (a constant), preventing the program from changing its value during execution."
      }
    },
    {
      id: "ref-stdio",
      title: "stdio.h Functions",
      section: "C Reference Sheets",
      content: `The \`<stdio.h>\` header provides functions for console input, output, and file operations.

| Function | Description |
| :--- | :--- |
| **\`fopen()\`** | Opens a file and returns a file pointer |
| **\`fclose()\`** | Closes a file |
| **\`feof()\`** | Returns true if file read reaches the end of the file |
| **\`ferror()\`** | Returns true if a recent file operation encountered an error |
| **\`fgetc()\`** | Returns the ASCII value of the next character in a file |
| **\`fgets()\`** | Reads a line from a file |
| **\`fputc()\`** | Writes a character into a file |
| **\`fputs()\`** | Writes a string into a file |
| **\`fprintf()\`** | Writes a formatted string into a file |
| **\`fread()\`** | Reads binary block data from a file |
| **\`fwrite()\`** | Writes binary block data to a file |
| **\`fscanf()\`** | Reads formatted data from a file |
| **\`fseek()\`** | Moves the file pointer position indicator |
| **\`ftell()\`** | Returns the current file pointer position indicator |
| **\`rewind()\`** | Resets the file pointer position to the beginning of the file |
| **\`getc() / putc()\`** | Identical to \`fgetc() / fputc()\` |
| **\`getchar()\`** | Reads one character of user input from standard input |
| **\`putchar()\`** | Outputs a single character to the console |
| **\`printf()\`** | Outputs a formatted string to the console |
| **\`scanf()\`** | Reads formatted user input from standard input |
| **\`sprintf()\`** | Writes formatted output into a character array buffer |
| **\`snprintf()\`** | Safely writes formatted output into a char buffer with bounds |
| **\`sscanf()\`** | Reads formatted input from a character array buffer |
| **\`remove()\`** | Deletes a file from the disk |
| **\`rename()\`** | Changes the name of a file |`,
      codeSnippet: `#include <stdio.h>

int main() {
  char buffer[100];
  int age = 20;
  char name[] = "Alice";

  // sprintf: write formatted output to string
  sprintf(buffer, "Name: %s, Age: %d", name, age);
  printf("Buffer content: %s\\n", buffer);

  // sscanf: read formatted variables from string
  char parsedName[50];
  int parsedAge;
  sscanf(buffer, "Name: %s Age: %d", parsedName, &parsedAge);
  
  // putchar: print single character
  putchar('O');
  putchar('K');
  putchar('\\n');

  return 0;
}`,
      codeOutput: "Buffer content: Name: Alice, Age: 20\nOK\n",
      quiz: {
        question: "Which function in stdio.h is used to write formatted data into a character array rather than outputting to the console?",
        options: [
          "sscanf()",
          "fprintf()",
          "sprintf()",
          "fgets()"
        ],
        correctAnswerIndex: 2,
        explanation: "sprintf() (string printf) writes formatted text into a char buffer, whereas standard printf() outputs directly to stdout (the console)."
      }
    },
    {
      id: "ref-stdlib",
      title: "stdlib.h Functions",
      section: "C Reference Sheets",
      content: `The \`<stdlib.h>\` header (standard library) provides general utilities including memory allocation, conversions, random numbers, and process control.

| Function | Description |
| :--- | :--- |
| **\`malloc()\`** | Allocates dynamic heap memory (uninitialized) |
| **\`calloc()\`** | Allocates dynamic heap memory and initializes to zero |
| **\`realloc()\`** | Resizes an allocated dynamic memory block |
| **\`free()\`** | Deallocates dynamic memory blocks |
| **\`rand()\`** | Generates a pseudo-random integer |
| **\`srand()\`** | Sets the seed starting point for the random generator |
| **\`atoi()\`** | Converts a string representation of a number to an integer |
| **\`atof()\`** | Converts a string representation of a number to a double |
| **\`atol() / atoll()\`** | Converts a string to a long / long long integer |
| **\`abs()\`** | Returns the absolute (positive) value of an integer |
| **\`div()\`** | Returns the quotient and remainder of an integer division |
| **\`qsort()\`** | Sorts the contents of an array using quicksort |
| **\`exit()\`** | Terminates the calling program immediately |`,
      codeSnippet: `#include <stdio.h>
#include <stdlib.h>

int main() {
  // 1. String to integer conversions
  char numStr[] = "456";
  int numVal = atoi(numStr);
  printf("Converted int: %d\\n", numVal + 4);

  // 2. Absolute value
  int negativeVal = -25;
  printf("Absolute of -25: %d\\n", abs(negativeVal));

  // 3. Simple div check
  div_t result = div(25, 7);
  printf("25 divided by 7: Quotient = %d, Remainder = %d\\n", result.quot, result.rem);

  return 0;
}`,
      codeOutput: "Converted int: 460\nAbsolute of -25: 25\n25 divided by 7: Quotient = 3, Remainder = 4",
      quiz: {
        question: "Which stdlib.h function converts a string representation of a decimal number (like '3.14') into a double precision float?",
        options: [
          "atoi()",
          "atol()",
          "atof()",
          "abs()"
        ],
        correctAnswerIndex: 2,
        explanation: "atof() stands for 'ascii to float'. It parses the characters in a string buffer and returns their double precision floating-point representation."
      }
    },
    {
      id: "ref-string",
      title: "string.h Functions",
      section: "C Reference Sheets",
      content: `The \`<string.h>\` library provides functions to copy, compare, concatenate, search, and clear string and memory byte buffers.

| Function | Description |
| :--- | :--- |
| **\`strlen()\`** | Returns the length of a string (excluding null-terminator) |
| **\`strcpy()\`** | Copies string contents to another buffer |
| **\`strncpy()\`** | Copies up to N characters of a string to a buffer |
| **\`strcat()\`** | Appends one string to the end of another |
| **\`strncat()\`** | Appends up to N characters to the end of a string |
| **\`strcmp()\`** | Compares two strings alphabetically |
| **\`strncmp()\`** | Compares up to N characters of two strings |
| **\`strchr() / strrchr()\`** | Locates the first / last occurrence of a character in a string |
| **\`strstr()\`** | Locates the first occurrence of a substring in a string |
| **\`strtok()\`** | Splits a string into tokens using specified delimiters |
| **\`strcspn() / strspn()\`** | Evaluates matched prefix indices counts |
| **\`strerror()\`** | Returns the text description of an errno error code |
| **\`memcpy()\`** | Copies N bytes from one memory buffer to another |
| **\`memmove()\`** | Copies N bytes, handling overlapping buffers safely |
| **\`memset()\`** | Fills a memory buffer block with a constant byte value |
| **\`memcmp()\`** | Compares byte values of two memory blocks |
| **\`memchr()\`** | Locates a byte value in a memory block |`,
      codeSnippet: `#include <stdio.h>
#include <string.h>

int main() {
  char str[100] = "Base string";
  char src[] = " - Appended";

  // 1. Concatenate
  strcat(str, src);
  printf("Concat: %s\\n", str);

  // 2. Locate substring
  char *sub = strstr(str, "Appended");
  if (sub != NULL) {
    printf("Substring found starting at: %s\\n", sub);
  }

  // 3. Clear memory block (memset)
  char clearBuf[5] = "AAAA";
  memset(clearBuf, 'B', 3); // Fills first 3 bytes with 'B'
  printf("Memset buffer: %s\\n", clearBuf);

  return 0;
}`,
      codeOutput: "Concat: Base string - Appended\nSubstring found starting at: Appended\nMemset buffer: BBBA",
      quiz: {
        question: "Which function is used to copy a raw chunk of memory of a specified size from one buffer to another, without checking for null-terminators?",
        options: [
          "strcpy()",
          "memcpy()",
          "memset()",
          "strcat()"
        ],
        correctAnswerIndex: 1,
        explanation: "memcpy() (memory copy) copies a specified number of raw bytes directly between buffers, whereas strcpy() stops copying as soon as it hits a null-terminator ('\\0')."
      }
    },
    {
      id: "ref-math",
      title: "math.h Functions",
      section: "C Reference Sheets",
      content: `The \`<math.h>\` library provides functions to perform complex mathematical computations on floating-point values.

| Function | Description |
| :--- | :--- |
| **\`sqrt(x)\`** | Returns the square root of x |
| **\`cbrt(x)\`** | Returns the cube root of x |
| **\`pow(x, y)\`** | Returns x raised to the power of y ($x^y$) |
| **\`ceil(x) / floor(x)\`** | Rounds x upwards / downwards to the nearest integer |
| **\`round(x)\`** | Rounds x to the nearest integer |
| **\`fabs(x)\`** | Returns the absolute (positive) value of a floating-point number |
| **\`fmod(x, y)\`** | Returns the floating-point remainder of division x/y |
| **\`fmax(x, y) / fmin(x, y)\`** | Returns the highest / lowest value among x and y |
| **\`sin(x) / cos(x) / tan(x)\`** | Returns standard trigonometric ratios (x in radians) |
| **\`asin() / acos() / atan()\`** | Inverse trigonometric calculations |
| **\`sinh() / cosh() / tanh()\`** | Hyperbolic trigonometric calculations |
| **\`log(x) / log10(x) / log2(x)\`**| Natural / base-10 / base-2 logarithms of x |
| **\`exp(x) / exp2(x)\`** | Exponential functions ($e^x$ / $2^x$) |
| **\`trunc(x)\`** | Truncates the fractional part, returning the integer part |
| **\`hypot(x, y)\`** | Returns hypotenuse length \`sqrt(x*x + y*y)\` |`,
      codeSnippet: `#include <stdio.h>
#include <math.h>

int main() {
  double num = -5.75;
  printf("Absolute value: %.2f\\n", fabs(num));
  printf("Ceil: %.2f\\n", ceil(num));
  printf("Floor: %.2f\\n", floor(num));
  printf("Truncate: %.2f\\n\\n", trunc(num));

  printf("fmod of 10.5 / 3.0: %.2f\\n", fmod(10.5, 3.0));
  printf("Hypotenuse (3, 4): %.2f\\n", hypot(3.0, 4.0));
  return 0;
}`,
      codeOutput: "Absolute value: 5.75\nCeil: -5.00\nFloor: -6.00\nTruncate: -5.00\n\nfmod of 10.5 / 3.0: 1.50\nHypotenuse (3, 4): 5.00",
      quiz: {
        question: "Which function calculates the absolute value of a floating-point decimal number in C?",
        options: [
          "abs()",
          "fabs()",
          "fmod()",
          "copysign()"
        ],
        correctAnswerIndex: 1,
        explanation: "fabs() is specifically designed for floating-point values, whereas abs() is for standard integers."
      }
    },
    {
      id: "ref-ctype",
      title: "ctype.h Functions",
      section: "C Reference Sheets",
      content: `The \`<ctype.h>\` header contains functions to classify and transform individual ASCII characters (integers).

| Function | Description |
| :--- | :--- |
| **\`isalpha()\`** | Checks if a character is a letter (A-Z, a-z) |
| **\`isdigit()\`** | Checks if a character is a decimal digit (0-9) |
| **\`isalnum()\`** | Checks if a character is alphanumeric (letter or digit) |
| **\`islower() / isupper()\`** | Checks if character is lowercase / uppercase |
| **\`isspace()\`** | Checks if character is whitespace (space, tab, newline, carriage return) |
| **\`ispunct()\`** | Checks if character is a punctuation symbol |
| **\`isprint() / isgraph()\`** | Checks if character is printable / graphical |
| **\`iscntrl()\`** | Checks if character is a system control code |
| **\`isxdigit()\`** | Checks if character is a valid hexadecimal digit |
| **\`tolower() / toupper()\`** | Transforms character to its lowercase / uppercase equivalent |`,
      codeSnippet: `#include <stdio.h>
#include <ctype.h>

int main() {
  char c1 = 'a';
  char c2 = '9';
  char c3 = ' ';

  printf("Is 'a' alpha? %d\\n", isalpha(c1) != 0);
  printf("Is '9' digit? %d\\n", isdigit(c2) != 0);
  printf("Is space whitespace? %d\\n\\n", isspace(c3) != 0);

  printf("Upper 'a': %c\\n", toupper(c1));
  printf("Lower 'G': %c\\n", tolower('G'));
  
  return 0;
}`,
      codeOutput: "Is 'a' alpha? 1\nIs '9' digit? 1\nIs space whitespace? 1\n\nUpper 'a': A\nLower 'G': g",
      quiz: {
        question: "What does isalpha('5') evaluate to?",
        options: [
          "A non-zero value (True)",
          "Zero (False)",
          "The character '5'",
          "Syntax Error"
        ],
        correctAnswerIndex: 1,
        explanation: "'5' is a numeric digit, not an alphabetic letter, so isalpha() returns 0 (False)."
      }
    },
    {
      id: "ref-time",
      title: "time.h Functions",
      section: "C Reference Sheets",
      content: `The \`<time.h>\` library provides functions to check standard calendars, construct timer limits, and evaluate runtime execution speeds.

| Function | Description |
| :--- | :--- |
| **\`time()\`** | Returns the current calendar time as seconds since the Unix Epoch |
| **\`localtime()\`** | Converts a \`time_t\` seconds value into a local time \`struct tm\` pointer |
| **\`gmtime()\`** | Converts a \`time_t\` seconds value into a UTC time \`struct tm\` pointer |
| **\`ctime()\`** | Directly converts a \`time_t\` pointer into a standard date/time string |
| **\`asctime()\`** | Converts a \`struct tm\` pointer into a standard date/time string |
| **\`strftime()\`** | Formats \`struct tm\` time components into a custom string buffer |
| **\`difftime()\`** | Calculates the elapsed difference in seconds between two \`time_t\` values |
| **\`mktime()\`** | Converts a filled \`struct tm\` struct into a \`time_t\` seconds value |
| **\`clock()\`** | Returns processor clock ticks consumed since the program launched |`,
      codeSnippet: `#include <stdio.h>
#include <time.h>

int main() {
  time_t start = time(NULL);
  
  // Dummy work simulation
  volatile long i;
  for (i = 0; i < 50000000; i++);

  time_t end = time(NULL);
  double elapsed = difftime(end, start);
  printf("Elapsed seconds (difftime): %.1f\\n", elapsed);

  clock_t ticks = clock();
  printf("Processor ticks consumed: %ld\\n", (long)ticks);
  return 0;
}`,
      codeOutput: "Elapsed seconds (difftime): 0.0\nProcessor ticks consumed: 12500",
      quiz: {
        question: "Which function calculates the difference in seconds between two time_t timestamps?",
        options: [
          "localtime()",
          "difftime()",
          "mktime()",
          "clock()"
        ],
        correctAnswerIndex: 1,
        explanation: "difftime(time1, time2) takes two time_t variables and returns a double value representing the seconds elapsed between them."
      }
    }
  ]
};
