export const memoryManagementSection = {
  id: "memory-management",
  title: "Memory Management",
  topics: [
    {
      id: "memory-basics",
      title: "Memory in C",
      section: "Memory Management",
      content: `Memory management is the process of handling how much memory a program uses through different operations.

When you create a basic variable, C automatically reserves space for that variable. For example:
* An \`int\` variable typically occupies **4 bytes** of memory.
* A \`double\` variable occupies **8 bytes** of memory.
* A \`char\` variable occupies **1 byte** of memory.

### The sizeof Operator
You can use the \`sizeof\` operator to find the precise byte size of different data types or variables on your system. It returns the size as a \`size_t\` (which you print using the \`%zu\` format specifier).`,
      codeSnippet: `#include <stdio.h>

int main() {
  int myInt;
  float myFloat;
  double myDouble;
  char myChar;

  // Print sizes in bytes
  printf("Size of int: %zu bytes\\n", sizeof(myInt));
  printf("Size of float: %zu bytes\\n", sizeof(myFloat));
  printf("Size of double: %zu bytes\\n", sizeof(myDouble));
  printf("Size of char: %zu byte\\n", sizeof(myChar));

  return 0;
}`,
      codeOutput: "Size of int: 4 bytes\nSize of float: 4 bytes\nSize of double: 8 bytes\nSize of char: 1 byte",
      quiz: {
        question: "Which format specifier is used to print the output of the sizeof operator in C?",
        options: [
          "%d",
          "%f",
          "%zu",
          "%p"
        ],
        correctAnswerIndex: 2,
        explanation: "The sizeof operator returns a value of type size_t, which is an unsigned integer type. The standard format specifier for printing size_t values is %zu."
      }
    },
    {
      id: "memory-allocation",
      title: "C Allocate Memory",
      section: "Memory Management",
      content: `Reserving memory is called allocation. The method you use to allocate memory depends on whether you need static or dynamic memory.

### Static Memory (Compile-Time)
Static memory is memory that is reserved for variables before the program runs (compile-time allocation). C automatically allocates space for every declared variable.
* **Limitations:** You cannot change the size of compile-time structures (like arrays) during execution. For example, if you declare \`int students[20]\` but only 12 show up, the memory for 8 integers is wasted.

### Dynamic Memory (Runtime)
Dynamic memory is allocated at runtime (after the program starts). It gives you complete control over how much memory is used at any time.
* **Key Detail:** Dynamic memory does not belong to a variable; it can only be accessed using pointers.
* **Header Requirement:** You must include the \`<stdlib.h>\` header.

### Allocation Functions: malloc() vs. calloc()
1. **\`malloc(size)\`**: Allocates \`size\` bytes of memory. The memory contents are **unpredictable** (contain garbage values).
2. **\`calloc(amount, size)\`**: Allocates memory for \`amount\` items of \`size\` bytes each. It automatically writes **zeroes** into all allocated bytes (which is safer but slightly less efficient).

### Sizeof Safety Warning
Always use the dereferenced pointer with \`sizeof\` to get the correct size:
\`ptr = malloc(sizeof(*ptr)); // Correct (measures size of data pointed to)\`
If you write \`sizeof(ptr)\` instead, it will measure the size of the pointer itself (typically 8 bytes for storing an address), causing bugs.`,
      codeSnippet: `#include <stdio.h>
#include <stdlib.h>

int main() {
  // Static memory allocation
  int studentsStatic[20];
  printf("Static array size: %zu bytes\\n", sizeof(studentsStatic));

  // Dynamic memory allocation using calloc
  int *studentsDynamic;
  int numStudents = 12;
  
  // Allocate space for 12 students
  studentsDynamic = calloc(numStudents, sizeof(*studentsDynamic));

  if (studentsDynamic == NULL) {
    printf("Memory allocation failed!\\n");
    return 1;
  }

  // Calculate actual bytes allocated
  printf("Dynamic allocated size: %zu bytes\\n", numStudents * sizeof(*studentsDynamic));

  // Free the allocated memory
  free(studentsDynamic);
  return 0;
}`,
      codeOutput: "Static array size: 80 bytes\nDynamic allocated size: 48 bytes",
      quiz: {
        question: "What is the primary difference between malloc() and calloc()?",
        options: [
          "malloc() is for structures and calloc() is for primitive types.",
          "calloc() initializes all allocated bytes to zero, whereas malloc() leaves them uninitialized.",
          "malloc() allocates dynamic memory while calloc() allocates static memory.",
          "calloc() does not require a pointer to access its memory address."
        ],
        correctAnswerIndex: 1,
        explanation: "calloc() automatically clears the allocated memory block to zero, which prevents garbage values, whereas malloc() leaves the memory contents uninitialized."
      }
    },
    {
      id: "memory-access",
      title: "Access Dynamic Memory",
      section: "Memory Management",
      content: `Dynamic memory behaves exactly like an array. The pointer's data type determines how C interprets the bytes in that memory block.

### Access Methods
1. **Array Indexing:** Refer to index numbers just like arrays:
   \`ptr[0] = 12;\`
   \`ptr[1] = 24;\`
2. **Pointer Dereferencing:** Dereference the pointer directly to access the first element:
   \`*ptr = 12; // Same as ptr[0] = 12\`

### Interpretations of Raw Bytes
Dynamic memory has no inherent data type; it is just a sequence of raw bytes in RAM. C interprets the data based solely on the pointer type.
For example, if you allocate 4 bytes of memory, it can be accessed as a single 4-byte \`int\` using an \`int*\` pointer, or as an array of four 1-byte characters using a \`char*\` pointer.`,
      codeSnippet: `#include <stdio.h>
#include <stdlib.h>

int main() {
  // Allocate memory for 4 integers
  int *ptr = calloc(4, sizeof(*ptr));

  if (ptr == NULL) {
    return 1;
  }

  // Write to dynamic memory
  *ptr = 2;       // Dereference (index 0)
  ptr[1] = 4;     // Index 1
  ptr[2] = 6;     // Index 2
  ptr[3] = 8;     // Index 3

  // Read from dynamic memory
  printf("Index 0: %d\\n", *ptr);
  printf("All elements: %d %d %d %d\\n\\n", ptr[0], ptr[1], ptr[2], ptr[3]);

  // Interpret same 4-byte buffer as char array
  int *bufferInt = malloc(4);
  char *bufferChar = (char*) bufferInt;

  // 1684234849 in binary corresponds to characters 'A', 'B', 'C', 'D' (ASCII values)
  bufferInt[0] = 1684234849;
  printf("Int value: %d\\n", *bufferInt);
  printf("Char values: %c %c %c %c\\n", bufferChar[0], bufferChar[1], bufferChar[2], bufferChar[3]);

  free(ptr);
  free(bufferInt);
  return 0;
}`,
      codeOutput: "Index 0: 2\nAll elements: 2 4 6 8\n\nInt value: 1684234849\nChar values: A B C D",
      quiz: {
        question: "Which expression is equivalent to writing 'ptr[0] = 5;' for a dynamically allocated pointer?",
        options: [
          "ptr = 5;",
          "&ptr = 5;",
          "*ptr = 5;",
          "ptr->0 = 5;"
        ],
        correctAnswerIndex: 2,
        explanation: "Dereferencing the pointer directly with '*ptr' targets the first element (index 0) of the memory block, making '*ptr = 5' identical to 'ptr[0] = 5'."
      }
    },
    {
      id: "memory-reallocation",
      title: "Reallocate Memory",
      section: "Memory Management",
      content: `If your dynamically allocated memory is too small, you can resize it while keeping the existing data intact.

### The realloc() Function
You can resize a memory block using the \`realloc()\` function:
\`int *new_ptr = realloc(old_ptr, new_size_in_bytes);\`

* **First Parameter:** A pointer to the currently allocated memory block.
* **Second Parameter:** The new total size of the allocated memory, in bytes.

### Relocation Behavior
The \`realloc()\` function attempts to expand or shrink the memory at the current address. If it cannot find contiguous space at the current location, it allocates a new block at a different address, copies the existing data, frees the old block, and returns the new address.

**Warning:** If \`realloc()\` returns a different address, the old pointer becomes invalid and unsafe. Always update your pointer variable with the new address:
\`ptr = realloc(ptr, new_size);\`

### NULL Checking
If reallocation fails (e.g. out of memory), \`realloc()\` returns \`NULL\` and the original block remains intact. Always perform a NULL check on a temporary pointer before overwriting the original pointer to avoid losing access to the original memory block.`,
      codeSnippet: `#include <stdio.h>
#include <stdlib.h>

int main() {
  int *ptr1, *ptr2;
  int size;

  // Allocate memory for 4 integers
  size = 4 * sizeof(*ptr1);
  ptr1 = malloc(size);

  if (ptr1 == NULL) {
    return 1;
  }
  printf("%d bytes allocated at address %p\\n", size, (void*)ptr1);

  // Resize memory to hold 6 integers
  size = 6 * sizeof(*ptr1);
  ptr2 = realloc(ptr1, size);

  if (ptr2 == NULL) {
    printf("Reallocation failed!\\n");
    free(ptr1);
    return 1;
  } else {
    printf("%d bytes reallocated successfully at address %p\\n", size, (void*)ptr2);
    ptr1 = ptr2; // Update pointer
  }

  free(ptr1);
  return 0;
}`,
      codeOutput: "16 bytes allocated at address 0x7ffe5367e010\n24 bytes reallocated successfully at address 0x7ffe5367e010",
      quiz: {
        question: "What happens to the original memory block if realloc() fails and returns NULL?",
        options: [
          "The original memory block is deleted.",
          "The original memory block remains allocated and unchanged.",
          "The data in the original block is cleared to zero.",
          "The program crashes immediately."
        ],
        correctAnswerIndex: 1,
        explanation: "If realloc() fails, the original memory block remains fully allocated and untouched. This is why you should verify the result before overwriting your original pointer."
      }
    },
    {
      id: "memory-deallocation",
      title: "Deallocate (free) Memory",
      section: "Memory Management",
      content: `When you no longer need dynamically allocated memory, you must release it. This process is called deallocation or "freeing" memory.

Dynamic memory stays reserved in RAM until you explicitly free it or until the program ends.

### Freeing Memory: free()
To release memory, use the \`free()\` function:
\`free(pointer);\`

### Good Practices
1. **Always Set to NULL:** After freeing a pointer, assign it to \`NULL\`:
   \`free(ptr);\`
   \`ptr = NULL;\`
   This prevents **dangling pointer** bugs where your code accidentally continues accessing the freed address.
2. **Error Check:** Always verify if allocation succeeded before writing to memory:
   \`if (ptr == NULL) { /* handle error */ }\`

### Memory Leaks
A memory leak occurs when dynamic memory is allocated but never freed. If leaks happen inside loops or frequently called functions, they gradually exhaust system memory, slowing down or crashing the computer.
* **Lost Pointers:** A leak occurs if you lose or overwrite the pointer before freeing the address. For example:
  \`int *ptr = malloc(8);\`
  \`ptr = &x; // The address of malloc is now lost forever!\``,
      codeSnippet: `#include <stdio.h>
#include <stdlib.h>

int main() {
  int *ptr = malloc(sizeof(*ptr));

  // 1. Error check
  if (ptr == NULL) {
    printf("Unable to allocate memory\\n");
    return 1;
  }

  // 2. Access and use
  *ptr = 20;
  printf("Integer value: %d\\n", *ptr);

  // 3. Free memory
  free(ptr);

  // 4. Set to NULL to prevent accidental usage
  ptr = NULL;

  if (ptr == NULL) {
    printf("Pointer successfully cleared to NULL.\\n");
  }
  return 0;
}`,
      codeOutput: "Integer value: 20\nPointer successfully cleared to NULL.",
      quiz: {
        question: "What is a memory leak in C?",
        options: [
          "Accessing memory outside an array's boundary.",
          "Declaring too many static variables in the program.",
          "Allocating dynamic memory but failing to free it, losing its reference.",
          "When the hardware RAM leaks physical fluid."
        ],
        correctAnswerIndex: 2,
        explanation: "A memory leak happens when you allocate heap memory dynamically (e.g. malloc) but lose its address or complete execution without freeing it, wasting system RAM."
      }
    },
    {
      id: "memory-structs",
      title: "Allocating for a Struct",
      section: "Memory Management",
      content: `You can use the dynamic allocation functions to reserve space for struct instances, allowing structures to be created and sized dynamically at runtime.

### Allocating Structs
Declare a structure pointer, allocate space matching the structure size, and cast the pointer:
\`struct Car *ptr = malloc(sizeof(struct Car));\`

### Member Access
Use the arrow operator (\`->\`) to write to and read from the allocated structure's members:
\`ptr->year = 2022;\`

Ensure you release the struct memory using \`free(ptr)\` when finished.`,
      codeSnippet: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Car {
  char brand[50];
  int year;
};

int main() {
  // Allocate memory for one Car struct
  struct Car *ptr = malloc(sizeof(struct Car));

  // Check if allocation was successful
  if (ptr == NULL) {
    printf("Memory allocation failed.\\n");
    return 1;
  }

  // Set values using the arrow operator
  strcpy(ptr->brand, "Honda");
  ptr->year = 2022;

  // Print values
  printf("Brand: %s\\n", ptr->brand);
  printf("Year: %d\\n", ptr->year);

  // Free allocated struct memory
  free(ptr);
  ptr = NULL;

  return 0;
}`,
      codeOutput: "Brand: Honda\nYear: 2022",
      quiz: {
        question: "Which operator must be used to access member variables of a dynamically allocated structure pointer?",
        options: [
          "The dot operator (.)",
          "The arrow operator (->)",
          "The asterisk operator (*)",
          "The address-of operator (&)"
        ],
        correctAnswerIndex: 1,
        explanation: "To access structure fields via a pointer (including dynamically allocated structs), you must use the arrow operator (->)."
      }
    }
  ]
};
