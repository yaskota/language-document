export const pointersSection = {
  id: "pointers",
  title: "Pointers",
  topics: [
    {
      id: "pointer-basics",
      title: "Pointer Basics",
      section: "Pointers",
      content: `A pointer is a variable that stores the memory address of another variable as its value.

### Creating Pointers
A pointer variable is created with the dereference operator \`*\`, and it must match the data type of the variable it points to:
\`int myAge = 43;\`
\`int* ptr = &myAge;\`

* **Reference operator (\`&\`):** Gets the memory address of a variable.
* **Pointer declaration (\`int* ptr\`):** Declares a pointer variable named \`ptr\` that stores the address of an integer variable.

### Dereferencing Pointers
You can use the pointer to get the memory address. 

Additionally, you can also get the value of the variable the pointer points to by using the \`*\` operator (the dereference operator):
\`printf("%d", *ptr); // Outputs 43\`

* **\`ptr\`** holds the memory address (reference).
* **\`*ptr\`** yields the actual value stored at that address (dereference).`,
      codeSnippet: `#include <stdio.h>

int main() {
  int myAge = 43;     // An int variable
  int* ptr = &myAge;  // A pointer variable that stores the address of myAge

  // Output the value of myAge
  printf("Value: %d\\n", myAge);

  // Output the memory address of myAge
  printf("Address via &: %p\\n", (void*)&myAge);

  // Output the memory address of myAge using the pointer
  printf("Address via pointer: %p\\n", (void*)ptr);

  // Dereference: Output the value of myAge with the pointer
  printf("Value via dereference: %d\\n", *ptr);
  return 0;
}`,
      codeOutput: "Value: 43\nAddress via &: 0x7ffe5367e044\nAddress via pointer: 0x7ffe5367e044\nValue via dereference: 43",
      quiz: {
        question: "Which operator is used to get the value of the variable that a pointer is pointing to (dereferencing)?",
        options: [
          "The & operator",
          "The * operator",
          "The -> operator",
          "The % operator"
        ],
        correctAnswerIndex: 1,
        explanation: "The asterisk (*) acts as the dereference operator when applied to an already declared pointer variable, accessing the value stored at the target address."
      }
    },
    {
      id: "pointers-arrays",
      title: "Pointers and Arrays",
      section: "Pointers",
      content: `You can use pointers to access and navigate array elements in C.

Recall that arrays are stored in contiguous (neighboring) memory locations. Let's look at printing the memory address of each array element:
\`&myNumbers[i]\`

### Spacing in Memory Addresses
Notice that the memory addresses of consecutive elements in an integer array differ by **4 bytes**. 

This is because an \`int\` type is 4 bytes in memory. The compiler reserves 4 bytes for each element. For a 4-element array, the entire array occupies 16 bytes (\`4 * 4\`).`,
      codeSnippet: `#include <stdio.h>

int main() {
  int myNumbers[4] = {25, 50, 75, 100};
  int i;

  printf("Element values:\\n");
  for (i = 0; i < 4; i++) {
    printf("%d\\n", myNumbers[i]);
  }

  printf("\\nElement memory addresses:\\n");
  for (i = 0; i < 4; i++) {
    printf("%p\\n", (void*)&myNumbers[i]);
  }

  printf("\\nSize of single int: %zu bytes\\n", sizeof(int));
  printf("Size of array: %zu bytes\\n", sizeof(myNumbers));
  return 0;
}`,
      codeOutput: "Element values:\n25\n50\n75\n100\n\nElement memory addresses:\n0x7ffe70f9d8f0\n0x7ffe70f9d8f4\n0x7ffe70f9d8f8\n0x7ffe70f9d8fc\n\nSize of single int: 4 bytes\nSize of array: 16 bytes",
      quiz: {
        question: "If an array is defined as 'double arr[5];' (where sizeof(double) = 8), what is the difference in bytes between the memory addresses of arr[1] and arr[2]?",
        options: [
          "1 byte",
          "4 bytes",
          "8 bytes",
          "40 bytes"
        ],
        correctAnswerIndex: 2,
        explanation: "Since double elements take 8 bytes, consecutive array elements are spaced exactly 8 bytes apart in contiguous memory."
      }
    },
    {
      id: "pointer-arithmetic",
      title: "Pointer Arithmetic",
      section: "Pointers",
      content: `Pointer arithmetic means changing the value of a pointer to make it point to a different element in memory.

### Next Element offsets
Because array elements are stored next to each other in memory, if a pointer \`p\` points to index 0, adding 1 (\`p + 1\`) shifts it to point to index 1:
\`*(p + 1) // accesses value of index 1\`

### Increment and Decrement
You can move a pointer forward and backward using standard operators:
* \`p++\` - Move pointer to the next element.
* \`p--\` - Move pointer to the previous element.
* \`p += 2\` - Jump forward by two elements.

### Pointer Subtraction (Distance)
You can subtract two pointers pointing within the same array to calculate the number of elements separating them.
\`long distance = end - start;\`

**Note:** Pointer subtraction only works within the same array, and the result is measured in elements, not bytes.

### Pointer Arithmetic Depends on Type
When you add 1 to a pointer, it moves forward by the size of the data type it points to, not just by 1 byte:
* An \`int*\` pointer moves by \`sizeof(int)\` (usually 4 bytes).
* A \`char*\` pointer moves by \`sizeof(char)\` (1 byte).`,
      codeSnippet: `#include <stdio.h>

int main() {
  int myNumbers[5] = {10, 20, 30, 40, 50};
  int *p = myNumbers; // points to index 0

  printf("Start: %d\\n", *p);
  printf("Next (+1): %d\\n", *(p + 1));

  p++; // move to index 1
  printf("After p++: %d\\n", *p);
  p--; // back to index 0
  printf("After p--: %d\\n", *p);

  p += 2; // jump to index 2
  printf("After p += 2: %d\\n", *p);

  // Distance check
  int *start = &myNumbers[1]; // points to 20
  int *end = &myNumbers[4];   // points to 50
  printf("Distance (end - start): %ld elements\\n\\n", end - start);

  // Type dependency check
  char letters[] = "Hi";
  char *pc = letters;
  printf("pi starts: %p, pi+1: %p (diff 4 bytes)\\n", (void*)myNumbers, (void*)(myNumbers + 1));
  printf("pc starts: %p, pc+1: %p (diff 1 byte)\\n", (void*)pc, (void*)(pc + 1));
  return 0;
}`,
      codeOutput: "Start: 10\nNext (+1): 20\nAfter p++: 20\nAfter p--: 10\nAfter p += 2: 30\nDistance (end - start): 3 elements\n\npi starts: 0x7ffe70f9d8f0, pi+1: 0x7ffe70f9d8f4 (diff 4 bytes)\npc starts: 0x7ffe70f9d8a0, pc+1: 0x7ffe70f9d8a1 (diff 1 byte)",
      quiz: {
        question: "If 'int *p' starts at address 2000, what address will 'p + 3' point to (assuming a 4-byte int)?",
        options: [
          "2003",
          "2012",
          "2006",
          "2008"
        ],
        correctAnswerIndex: 1,
        explanation: "p + 3 advances the pointer by 3 * sizeof(int) = 3 * 4 bytes = 12 bytes. 2000 + 12 = 2012."
      }
    },
    {
      id: "pointer-to-pointer",
      title: "Pointer to Pointer",
      section: "Pointers",
      content: `You can also have a pointer that points to another pointer. This is called a pointer to pointer (or "double pointer").

It represents one more level of indirection: a pointer that stores the memory address of another pointer.

* **Analogy:** A normal pointer is like a note with an address on it. A pointer to pointer is like a note telling you where that first note is kept.

### Levels of Dereference
* \`ptr\` holds address of \`myNum\`.
* \`pptr\` holds address of \`ptr\`.
* \`*ptr\` gives value of \`myNum\`.
* \`**pptr\` goes through both pointers to yield the value of \`myNum\`.

### Changing Values Through Double Pointers
Since \`**pptr\` accesses the original variable, you can use it to reassign the original variable's value:
\`**pptr = 20; // Reassigns myNum\``,
      codeSnippet: `#include <stdio.h>

int main() {
  int myNum = 10;
  int *ptr = &myNum;   // pointer to int
  int **pptr = &ptr;   // pointer to pointer

  printf("myNum = %d\\n", myNum);
  printf("*ptr = %d\\n", *ptr);
  printf("**pptr = %d\\n\\n", **pptr);

  // Changing value
  **pptr = 20;
  printf("After **pptr = 20:\\n");
  printf("myNum = %d\\n", myNum);
  return 0;
}`,
      codeOutput: "myNum = 10\n*ptr = 10\n**pptr = 10\n\nAfter **pptr = 20:\nmyNum = 20",
      quiz: {
        question: "If 'int val = 5;', 'int *p1 = &val;', and 'int **p2 = &p1;', which expression correctly accesses or updates 'val'?",
        options: [
          " *p2",
          "p2",
          "**p2",
          "&p2"
        ],
        correctAnswerIndex: 2,
        explanation: "Since p2 is a double pointer, it must be dereferenced twice (**p2) to reach the original int variable value."
      }
    },
    {
      id: "function-pointers",
      title: "Function Pointers",
      section: "Pointers",
      content: `A function pointer is like a normal pointer, but instead of pointing to a variable, it points to a function.

This means it stores the address of a function, allowing you to call that function using the pointer. 

Function pointers let you decide which function to run while the program is running, or when you want to pass a function as an argument to another function. Think of it like saving a phone number - the pointer knows where the function lives in memory, so you can "call" it later.

### Declaring a Function Pointer
The general syntax for declaring a function pointer is:
\`returnType (*pointerName)(parameterType1, parameterType2, ...);\`

For example:
\`int (*ptr)(int, int);\`

This means \`ptr\` is a pointer to a function that takes two \`int\` values and returns an \`int\`.

### Assigning a Function to a Pointer
You can assign a function to a pointer in two ways:
\`ptr = add;\`
\`ptr = &add;\`

Both are identical because the function's name already represents its address in memory.

### Calling a Function Through a Pointer
Once the pointer is assigned, you can call the function in two ways:
\`ptr(5, 3);\`
\`(*ptr)(5, 3);\`

Both are valid and do the same thing. A function name itself points to the start of its code in memory, acting like a pointer. Declaring a function pointer just gives you a variable that can hold that address so you can change it or pass it around.`,
      codeSnippet: `#include <stdio.h>

// A simple addition function
int add(int a, int b) {
  return a + b;
}

// Another greeting example
void greetMorning() { printf("Good morning!\\n"); }
void greetEvening() { printf("Good evening!\\n"); }

void greet(void (*func)()) {
  func();
}

int main() {
  // 1. Point to addition function
  int (*ptr)(int, int) = add;
  int result = ptr(5, 3);
  printf("Result: %d\\n\\n", result);

  // 2. Passing function pointers as arguments
  printf("Callbacks Greeting:\\n");
  greet(greetMorning);
  greet(greetEvening);
  return 0;
}`,
      codeOutput: "Result: 8\n\nCallbacks Greeting:\nGood morning!\nGood evening!",
      quiz: {
        question: "Which of the following is equivalent to calling a function through its pointer 'ptr(5, 3)'?",
        options: [
          "&ptr(5, 3)",
          "(*ptr)(5, 3)",
          "ptr->(5, 3)",
          "*(ptr + 5 + 3)"
        ],
        correctAnswerIndex: 1,
        explanation: "Both 'ptr(5, 3)' and '(*ptr)(5, 3)' are standard, equivalent syntax forms for invoking a function through a function pointer in C."
      }
    },
    {
      id: "callback-functions",
      title: "Callback Functions",
      section: "Pointers",
      content: `A callback function is a function that is passed as an argument to another function. The receiving function can then call it back (run it) whenever it needs to.

This is a powerful way to make your code flexible and reusable - you can decide which function should run, without changing the main logic. In C, callback functions are implemented using function pointers.

### Simple Callback
In a basic callback setup:
1. A normal function is defined (e.g. \`sayHello\`).
2. A coordinator function receives a function pointer as a parameter (e.g. \`runCallback\`).
3. The coordinator runs the callback internally.

### Callback with Parameters
You can also pass functions that take parameters as callbacks. You just need to make sure the function pointer type definition in the receiving function matches the signature of the callback function.`,
      codeSnippet: `#include <stdio.h>

void sayHello() {
  printf("Hello from the callback!\\n");
}

void runCallback(void (*callback)()) {
  printf("Before calling the callback...\\n");
  callback();
  printf("After calling the callback.\\n");
}

void addNumbers(int a, int b) {
  printf("The sum is: %d\\n", a + b);
}

void calculate(void (*callback)(int, int), int x, int y) {
  callback(x, y);
}

int main() {
  // Simple callback invocation
  runCallback(sayHello);
  printf("\\n");

  // Parameterized callback invocation
  calculate(addNumbers, 5, 3);
  return 0;
}`,
      codeOutput: "Before calling the callback...\nHello from the callback!\nAfter calling the callback.\n\nThe sum is: 8",
      quiz: {
        question: "What mechanism is typically used in C to implement callback functions?",
        options: [
          "Global variables",
          "Struct instances",
          "Function pointers",
          "Macros (#define)"
        ],
        correctAnswerIndex: 2,
        explanation: "Callback functions are implemented in C by passing function pointers as arguments to other functions, allowing them to invoke the pointed-to functions dynamically."
      }
    }
  ]
};
