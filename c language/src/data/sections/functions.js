export const functionsSection = {
  id: "functions",
  title: "Functions",
  topics: [
    {
      id: "function-basics",
      title: "Function Basics",
      section: "Functions",
      content: `A function is a block of code which only runs when it is called.

You can pass data, known as parameters, into a function. Functions are important for reusing code: define the code once, and use it many times.

### Predefined Functions
You already know what a function is because you have been using them the whole time! For example, \`main()\` is the starting function where execution begins, and \`printf()\` is a library function used to print text.

### Create a Function
To create (declare) your own function, specify the name of the function, followed by parentheses \`()\` and curly brackets \`{}\`:

### Syntax
\`void myFunction() {\`
\`  // code to be executed\`
\`}\`

* **\`myFunction\`** is the name of the function.
* **\`void\`** means that the function does not have a return value.

### Call a Function
Declared functions are not executed immediately. They are "saved for later use", and will be executed when they are called. 

To call a function, write the function's name followed by parentheses and a semicolon:
\`myFunction();\`

You can call a function multiple times.`,
      codeSnippet: `#include <stdio.h>

// Declare function
void myFunction() {
  printf("I just got executed!\\n");
}

void calculateSum() {
  int x = 5;
  int y = 10;
  int sum = x + y;
  printf("The sum of x + y is: %d\\n", sum);
}

int main() {
  // Call function multiple times
  myFunction();
  myFunction();
  
  // Call sum calculation function
  calculateSum();
  return 0;
}`,
      codeOutput: "I just got executed!\nI just got executed!\nThe sum of x + y is: 15",
      quiz: {
        question: "What does the 'void' keyword indicate when placed before a function name in C?",
        options: [
          "The function takes no inputs.",
          "The function does not return any value.",
          "The function is a system entry point.",
          "The function is ignored by the compiler."
        ],
        correctAnswerIndex: 1,
        explanation: "The 'void' return type tells the compiler that the function does not return a value upon completion of its execution."
      }
    },
    {
      id: "function-parameters",
      title: "Parameters & Arguments",
      section: "Functions",
      content: `Information can be passed to functions as parameters. Parameters act as variables inside the function.

Parameters are specified after the function name, inside the parentheses:

### Syntax
\`returnType functionName(parameter1, parameter2) {\`
\`  // code to be executed\`
\`}\`

### Parameters vs. Arguments
* **Parameter:** The variable declared in the function definition (e.g. \`char name[]\`).
* **Argument:** The actual value passed to the function when it is called (e.g. "Liam").

### Multiple Parameters
Inside the function, you can add as many parameters as you want, separated by commas. 

**Note:** The function call must have the same number of arguments as there are parameters, and they must be passed in the same order.

### Pass Arrays as Function Parameters
You can also pass arrays to a function:
\`void myFunction(int myNumbers[5])\`

When calling the function, you only need to use the name of the array:
\`myFunction(myNumbers);\``,
      codeSnippet: `#include <stdio.h>

// Function with single parameter
void greetUser(char name[]) {
  printf("Hello %s\\n", name);
}

// Function with multiple parameters
void printUserDetail(char name[], int age) {
  printf("Hello %s. You are %d years old.\\n", name, age);
}

// Function with array parameter
void printArray(int myNumbers[5]) {
  int i;
  for (i = 0; i < 5; i++) {
    printf("%d ", myNumbers[i]);
  }
  printf("\\n");
}

int main() {
  greetUser("Liam");
  greetUser("Jenny");

  printUserDetail("Anja", 30);

  int nums[5] = {10, 20, 30, 40, 50};
  printArray(nums);
  return 0;
}`,
      codeOutput: "Hello Liam\nHello Jenny\nHello Anja. You are 30 years old.\n10 20 30 40 50 \n",
      quiz: {
        question: "Which of the following is correct when passing a 1D array to a function?",
        options: [
          "You pass the array with brackets like: myFunction(arr[])",
          "You pass only the array name like: myFunction(arr)",
          "You must dereference the array like: myFunction(*arr)",
          "Arrays cannot be passed to functions in C"
        ],
        correctAnswerIndex: 1,
        explanation: "To pass an array, you just write the array name as the argument. The function parameter list itself declares it as an array (e.g. int arr[])."
      }
    },
    {
      id: "function-returns",
      title: "Return Values",
      section: "Functions",
      content: `If you want the function to return a value, specify a data type (such as \`int\`, \`float\`, etc.) instead of \`void\`, and use the \`return\` keyword inside the function:

### Syntax
\`int myFunction(int x) {\`
\`  return 5 + x;\`
\`}\`

### Storing Results
You can directly print the return value, or save the result inside a variable:
\`int result = myFunction(5, 3);\`

### Storing Multiple Results in Arrays
If you have multiple results from repeating function calls, it is good practice to store them in an array using index offsets.`,
      codeSnippet: `#include <stdio.h>

int add(int x, int y) {
  return x + y;
}

int main() {
  // Direct printing
  printf("Result is: %d\\n", add(5, 3));

  // Saving inside a variable
  int val = add(10, 20);
  printf("Saved value: %d\\n\\n", val);

  // Saving multiple results in array
  int resultArr[3];
  resultArr[0] = add(5, 3);
  resultArr[1] = add(8, 2);
  resultArr[2] = add(15, 15);

  int i;
  for (i = 0; i < 3; i++) {
    printf("Result%d is = %d\\n", i + 1, resultArr[i]);
  }
  return 0;
}`,
      codeOutput: "Result is: 8\nSaved value: 30\n\nResult1 is = 8\nResult2 is = 10\nResult3 is = 30",
      quiz: {
        question: "What keyword is used to send a value back to the calling function from inside a function body?",
        options: [
          "send",
          "yield",
          "return",
          "back"
        ],
        correctAnswerIndex: 2,
        explanation: "The 'return' statement exits the function and passes the evaluated value back to the caller."
      }
    },
    {
      id: "function-declaration",
      title: "Declaration & Definition",
      section: "Functions",
      content: `A function consists of two parts:
1. **Declaration:** The function name, return type, and parameters (if any).
2. **Definition:** The body of the function (code to be executed).

### Prototyping
For code organization, it is recommended to separate the declaration and the definition of the function. 

Typically, you write the function declaration (prototype) above \`main()\`, and write the function definition (implementation) below \`main()\`.

This makes your code organized, cleaner, and avoids implicit declaration compiler warnings.`,
      codeSnippet: `#include <stdio.h>

// 1. Function Declaration (Prototype)
int addNumbers(int a, int b);

int main() {
  // Call declared function
  int result = addNumbers(5, 7);
  printf("Result: %d\\n", result);
  return 0;
}

// 2. Function Definition (Implementation)
int addNumbers(int a, int b) {
  return a + b;
}`,
      codeOutput: "Result: 12",
      quiz: {
        question: "Why is it considered good practice to separate function declarations from definitions in C?",
        options: [
          "It prevents the program from using too much heap space.",
          "It allows calling functions in any order, improving structure and readability.",
          "It automatically makes functions inline.",
          "It changes local scope variables into global scope."
        ],
        correctAnswerIndex: 1,
        explanation: "Placing function declarations (prototypes) at the top of the file lets you call functions from anywhere (like main) before their complete definition is parsed by the compiler."
      }
    },
    {
      id: "function-scope",
      title: "Scope",
      section: "Functions",
      content: `In C, variables are only accessible inside the region they are created. This is called **scope**.

### Local Scope
A variable created inside a function belongs to the local scope of that function and cannot be accessed outside:
\`int x = 5; // Local variable\`

### Global Scope
A variable created outside of any function belongs to the global scope. Global variables are accessible from any function (both local and global):
\`int x = 5; // Global variable\`

### Variable Masking
If you declare a local variable with the same name as a global variable, C treats them as separate variables. The local variable masks the global variable inside the function.

**Caution:** Be careful with global variables, as they can be modified by any function, changing the global state unexpectedly.`,
      codeSnippet: `#include <stdio.h>

// Global variable x
int x = 5;

void printLocal() {
  // Local variable masking global variable
  int x = 22;
  printf("Local function x: %d\\n", x);
}

void modifyGlobal() {
  // Modifies the global variable x
  x = x + 1;
  printf("Modified global x inside function: %d\\n", x);
}

int main() {
  printLocal();
  printf("Global x in main: %d\\n", x);

  modifyGlobal();
  printf("Global x in main after modification: %d\\n", x);
  return 0;
}`,
      codeOutput: "Local function x: 22\nGlobal x in main: 5\nModified global x inside function: 6\nGlobal x in main after modification: 6",
      quiz: {
        question: "What happens if a local variable and a global variable share the same name?",
        options: [
          "A compilation syntax error occurs.",
          "The global variable is deleted.",
          "The local variable shadows or masks the global variable inside the function.",
          "They merge into a single shared memory address."
        ],
        correctAnswerIndex: 2,
        explanation: "Within the function's scope, the local variable takes precedence, shadowing the global variable with the same name."
      }
    },
    {
      id: "call-by-value",
      title: "Call by Value",
      section: "Functions",
      content: `C uses **Call by Value** by default when passing arguments to functions.

### How it works
* A copy of the actual parameters is passed to the formal parameters of the function.
* Changes made inside the function do **not** affect the original variables in the calling function.
* To alter original values, we must pass variables by reference using pointers.`,
      codeSnippet: `#include <stdio.h>

void swap(int x, int y) {
    int temp = x;
    x = y;
    y = temp;
}

int main() {
    int a = 10, b = 20;
    swap(a, b); // Passing copies
    printf("a = %d, b = %d (Not swapped!)\\n", a, b);
    return 0;
}`,
      codeOutput: "a = 10, b = 20 (Not swapped!)",
      quiz: {
        question: "In C, what is copied when passing arguments using standard 'call by value'?",
        options: [
          "The memory addresses of the variables",
          "The variable names",
          "The actual data values of the variables",
          "A pointer to the parent stack frame"
        ],
        correctAnswerIndex: 2,
        explanation: "Under call by value, C duplicates the actual values of the variables into new local parameters, leaving the original arguments untouched."
      }
    },

    {
      id: "math-functions",
      title: "Math Functions",
      section: "Functions",
      content: `C has useful built-in math functions to perform mathematical operations. To use them, include the \`<math.h>\` header:
\`#include <math.h>\`

### Common Math Functions
* **\`sqrt(x)\`**: Returns the square root of a double value.
* **\`ceil(x)\`**: Rounds a float/double upwards to its nearest integer.
* **\`floor(x)\`**: Rounds a float/double downwards to its nearest integer.
* **\`pow(x, y)\`**: Returns the value of \`x\` raised to the power of \`y\` ($x^y$).`,
      codeSnippet: `#include <stdio.h>
#include <math.h>

int main() {
  printf("Square root of 16: %f\\n", sqrt(16.0));
  printf("Ceil of 1.4: %f\\n", ceil(1.4));
  printf("Floor of 1.4: %f\\n", floor(1.4));
  printf("4 to power of 3: %f\\n", pow(4.0, 3.0));
  return 0;
}`,
      codeOutput: "Square root of 16: 4.000000\nCeil of 1.4: 2.000000\nFloor of 1.4: 1.000000\n4 to power of 3: 64.000000",
      quiz: {
        question: "Which function from math.h is used to round 2.7 downwards to 2.0?",
        options: [
          "ceil(2.7)",
          "floor(2.7)",
          "round(2.7)",
          "pow(2.7, 0)"
        ],
        correctAnswerIndex: 1,
        explanation: "The floor() function truncates or rounds down any fractional value to the nearest lower integer."
      }
    },
    {
      id: "inline-functions",
      title: "Inline Functions",
      section: "Functions",
      content: `An inline function is a small function where the compiler is requested to insert the code directly where it is called, instead of making a standard function call jump.

### How it works
For a regular function, the program execution jumps to the function address and then returns. An inline function instructs the compiler to copy the function body code directly to the call site, removing function call overhead (saving stack operations).
\`inline int add(int a, int b) { ... }\`

### Trade-offs
* **Pros:** Slightly faster execution for small, frequently-called functions.
* **Cons:** Overuse can cause **code bloat** (increased binary program size).

| Regular Function | Inline Function |
| :--- | :--- |
| Code jumps to the function each time it's called | Code is inserted directly where it's called |
| Slight call overhead (delay) | Slightly faster execution |
| Good for large functions | Good for small, simple functions |`,
      codeSnippet: `#include <stdio.h>

// Inline function suggestion
static inline int square(int x) {
  return x * x;
}

int main() {
  int val = 5;
  printf("Square of %d is: %d\\n", val, square(val));
  return 0;
}`,
      codeOutput: "Square of 5 is: 25",
      quiz: {
        question: "What is a major trade-off of making too many functions inline?",
        options: [
          "The compiler runs slower at runtime.",
          "Binary file size increases (code bloat).",
          "Variables automatically lose their scope.",
          "Recursion is executed instantly."
        ],
        correctAnswerIndex: 1,
        explanation: "Since inline code copies the function body to every call location, overusing inline on large functions increases the final compiled binary size (code bloat)."
      }
    },
    {
      id: "recursion",
      title: "Recursion",
      section: "Functions",
      content: `Recursion is the process in which a function calls itself, directly or indirectly.

### Crucial Components
1. **Base Case:** The halting condition. Prevents infinite calls and stack overflows.
2. **Recursive Case:** The formula/code block that calls the function with simpler inputs.

### Range Sum Example
Adding a range of numbers 1 to 10 recursively:
\`10 + sum(9) -> 10 + 9 + sum(8) -> ...\`

### Factorial Example
Calculating factorial recursively:
\`n * factorial(n - 1) // stops when n <= 1\``,
      codeSnippet: `#include <stdio.h>

// Range Sum
int sum(int k) {
  if (k > 0) {
    return k + sum(k - 1);
  } else {
    return 0;
  }
}

// Countdown
void countdown(int n) {
  if (n > 0) {
    printf("%d ", n);
    countdown(n - 1);
  }
}

// Factorial
int factorial(int n) {
  if (n > 1) {
    return n * factorial(n - 1);
  } else {
    return 1;
  }
}

int main() {
  printf("Range sum of 10: %d\\n", sum(10));
  
  printf("Countdown: ");
  countdown(5);
  printf("\\n");

  printf("Factorial of 5: %d\\n", factorial(5));
  return 0;
}`,
      codeOutput: "Range sum of 10: 55\nCountdown: 5 4 3 2 1 \nFactorial of 5: 120",
      quiz: {
        question: "What is the primary danger of missing a proper 'base case' in a recursive function?",
        options: [
          "Division by zero",
          "A compilation error",
          "Stack overflow (infinite recursion)",
          "Memory leakage of heap"
        ],
        correctAnswerIndex: 2,
        explanation: "Without a base case to stop execution, the function calls itself indefinitely, exhausting the call stack space and triggering a stack overflow crash."
      }
    }
  ]
};
