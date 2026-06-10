export const structuresSection = {
  id: "structures",
  title: "Structures",
  topics: [
    {
      id: "structures-basics",
      title: "Structures Basics",
      section: "Structures",
      content: `Structures (also called structs) are a user-defined data type that allows grouping several related variables into one place.

Each variable in the structure is known as a member of the structure. Unlike an array, a structure can contain many different data types (int, float, char, etc.).

### Create a Structure
You can create a structure by using the \`struct\` keyword and declaring each of its members inside curly braces:
\`struct MyStructure {\`
\`  int myNum;\`
\`  char myLetter;\`
\`}; // End the structure with a semicolon\`

To access the structure, you must create a variable of it. Use the \`struct\` keyword inside your functions, followed by the name of the structure, and then the name of the variable:
\`struct MyStructure s1;\`

### Access Structure Members
To access members of a structure, use the dot syntax (\`.\`):
\`s1.myNum = 13;\`
\`s1.myLetter = 'B';\``,
      codeSnippet: `#include <stdio.h>

// Define a structure called myStructure
struct myStructure {
  int myNum;
  char myLetter;
};

int main() {
  // Create a structure variable of myStructure called s1
  struct myStructure s1;
  struct myStructure s2;

  // Assign values to members of s1
  s1.myNum = 13;
  s1.myLetter = 'B';

  // Assign values to members of s2
  s2.myNum = 20;
  s2.myLetter = 'C';

  // Print values
  printf("s1 number: %d\\n", s1.myNum);
  printf("s1 letter: %c\\n", s1.myLetter);
  printf("s2 number: %d\\n", s2.myNum);
  printf("s2 letter: %c\\n", s2.myLetter);

  return 0;
}`,
      codeOutput: "s1 number: 13\ns1 letter: B\ns2 number: 20\ns2 letter: C",
      quiz: {
        question: "Which of the following is correct syntax to declare a structure in C?",
        options: [
          "struct MyStruct { int x; };",
          "structure MyStruct { int x; }",
          "struct MyStruct { int x }",
          "MyStruct struct { int x; };"
        ],
        correctAnswerIndex: 0,
        explanation: "In C, structures are defined using the 'struct' keyword followed by curly braces containing member declarations, ending with a semicolon after the closing brace."
      }
    },
    {
      id: "nested-structures",
      title: "Nested Structures",
      section: "Structures",
      content: `A structure can also contain another structure as a member. This is called a nested structure, and it is useful when you want to group related data together in layers.

For example, a \`Car\` structure might contain an \`Owner\` structure to represent ownership details cleanly.

### Accessing Nested Members
To access members of a nested structure, chain the dot (\`.\`) operators from the outer variable down to the inner field:
\`car1.owner.firstName\``,
      codeSnippet: `#include <stdio.h>

struct Owner {
  char firstName[30];
  char lastName[30];
};

struct Car {
  char brand[30];
  int year;
  struct Owner owner; // Nested structure
};

int main() {
  struct Owner person = {"John", "Doe"};
  struct Car car1 = {"Toyota", 2010, person};

  printf("Car: %s (%d)\\n", car1.brand, car1.year);
  printf("Owner: %s %s\\n", car1.owner.firstName, car1.owner.lastName);

  return 0;
}`,
      codeOutput: "Car: Toyota (2010)\nOwner: John Doe",
      quiz: {
        question: "If struct B is nested inside struct A, and variable 'obj' is of type struct A, how is member 'x' of nested struct B accessed?",
        options: [
          "obj.x",
          "obj.B.x",
          "obj.nestedVar.x (where nestedVar is B's variable name in A)",
          "obj->nestedVar->x"
        ],
        correctAnswerIndex: 2,
        explanation: "You access nested fields by cascading dots through the member variable names: outerObject.nestedMemberVariable.innerField."
      }
    },
    {
      id: "structures-pointers",
      title: "Structures & Pointers",
      section: "Structures",
      content: `You can use pointers with structs to make your code more efficient, especially when passing structs to functions or changing their values without copying the entire structure's data in memory.

### The Arrow Operator (\`->\`)
To access members of a structure through a pointer, you must use the arrow operator (\`->\`) instead of the dot (\`.\`) operator:
\`struct Car *ptr = &car;\`
\`printf("Brand: %s", ptr->brand);\`

### Passing Struct Pointers to Functions
Passing a struct pointer to a function allows the function to modify the original struct's members directly. This is much faster and uses less memory because only a 4 or 8-byte address is copied, not the entire structure.`,
      codeSnippet: `#include <stdio.h>

struct Car {
  char brand[30];
  int year;
};

// Function that takes a pointer to a Car struct and updates the year
void updateYear(struct Car *c) {
  c->year = 2025;  // Change the year using ->
}

int main() {
  struct Car myCar = {"Toyota", 2020};
  struct Car *ptr = &myCar;

  // Access members using the -> operator
  printf("Brand via pointer: %s\\n", ptr->brand);
  printf("Initial Year: %d\\n", ptr->year);

  // Pass pointer to function
  updateYear(&myCar);  // Pass memory address

  printf("Updated Year: %d\\n", myCar.year);
  return 0;
}`,
      codeOutput: "Brand via pointer: Toyota\nInitial Year: 2020\nUpdated Year: 2025",
      quiz: {
        question: "What operator is used to access structure members when working with a structure pointer?",
        options: [
          "The dot operator (.)",
          "The arrow operator (->)",
          "The asterisk operator (*)",
          "The address-of operator (&)"
        ],
        correctAnswerIndex: 1,
        explanation: "The arrow operator (->) is syntactic shorthand in C for dereferencing a structure pointer and accessing a member: (*ptr).member."
      }
    },
    {
      id: "typedef",
      title: "C typedef",
      section: "Structures",
      content: `The \`typedef\` keyword lets you create a new name (an alias) for an existing type. This can make complex declarations easier to read and maintain.

### Why Use typedef?
1. **Simplifies Code:** Creates shorter, cleaner, and more readable type names.
2. **Improves Clarity:** Expresses programming intent better (for example, using \`Temperature\` instead of just \`float\`).
3. **Avoids Redundancy:** Lets you declare structure variables without writing the \`struct\` keyword every single time.

### typedef with struct
Instead of writing \`struct Car\` every time, you can write:
\`typedef struct {\`
\`  char brand[30];\`
\`  int year;\`
\`} Car;\`

Now you can declare variables simply with:
\`Car car1 = {"Ford", 1969};\``,
      codeSnippet: `#include <stdio.h>

// 1. Primitive typedef
typedef float Temperature;

// 2. Struct typedef
typedef struct {
  char firstName[20];
  char lastName[20];
} Owner;

typedef struct {
  char brand[20];
  int year;
  Owner owner; // Nested typedef structure
} Car;

int main() {
  Temperature today = 25.5;
  printf("Today: %.1f C\\n\\n", today);

  Owner person = {"John", "Doe"};
  Car car1 = {"BMW", 1999, person};

  printf("Car: %s %d\\n", car1.brand, car1.year);
  printf("Owner: %s %s\\n", car1.owner.firstName, car1.owner.lastName);
  return 0;
}`,
      codeOutput: "Today: 25.5 C\n\nCar: BMW 1999\nOwner: John Doe",
      quiz: {
        question: "What is the primary benefit of combining 'typedef' with 'struct' definitions in C?",
        options: [
          "It allocates less memory for struct instances.",
          "It lets you declare struct variables without needing the 'struct' keyword.",
          "It speeds up execution times of functions.",
          "It makes all struct member variables global."
        ],
        correctAnswerIndex: 1,
        explanation: "Using typedef with a struct creates a direct type name (alias), which removes the requirement to write the word 'struct' every time you instantiate a variable."
      }
    },
    {
      id: "unions",
      title: "C Unions",
      section: "Structures",
      content: `A union is similar to a struct in that it can store members of different data types. However, they manage memory very differently:

* **Struct:** Each member has its own separate memory location. You can access all members simultaneously.
* **Union:** All members share the same memory location. You can only store a value in one member at a time.

### Memory Reuse
Since all union members share the same storage, writing a value to one member overwrites the value of all other members. Only the last assigned member holds a valid value.

Unions are highly useful when you only need to store one of several possible types at a time, allowing you to save substantial memory.

### Size of a Union
The size of a union will always be equal to the size of its largest member.`,
      codeSnippet: `#include <stdio.h>

union myUnion {
  int myNum;
  char myLetter;
  char myString[36];
};

int main() {
  union myUnion u1;

  // 1. Check union size (size of largest member: myString of 36 bytes)
  printf("Size of union: %zu bytes\\n", sizeof(u1));

  // 2. Set union members
  u1.myNum = 1000;
  
  // Overwrites the shared memory: myNum is no longer reliable
  u1.myLetter = 'A'; 

  printf("myLetter: %c\\n", u1.myLetter);
  printf("myNum (overwritten/invalid): %d\\n", u1.myNum);
  return 0;
}`,
      codeOutput: "Size of union: 36 bytes\nmyLetter: A\nmyNum (overwritten/invalid): 833",
      quiz: {
        question: "If a Union contains a char (1 byte), an int (4 bytes), and a double (8 bytes), what is the size of the Union?",
        options: [
          "13 bytes",
          "1 byte",
          "4 bytes",
          "8 bytes"
        ],
        correctAnswerIndex: 3,
        explanation: "A Union's size is determined by its largest member because all members share the same memory buffer. In this case, the double is the largest (8 bytes)."
      }
    },
    {
      id: "struct-padding",
      title: "Struct Padding & Alignment",
      section: "Structures",
      content: `When you create a struct in C, the compiler may insert some extra empty bytes of padding between members.

This is done to align variables to natural boundaries in memory, allowing the CPU to read data much faster.

### Padding Example
\`struct Example {\`
\`  char a; // 1 byte\`
\`  int b;  // 4 bytes\`
\`  char c; // 1 byte\`
\`};\`

You might expect this struct to occupy 1 + 4 + 1 = 6 bytes. However, \`sizeof(struct Example)\` will print **12 bytes**!

The compiler inserts 3 padding bytes after \`a\` so that \`b\` (which requires 4-byte alignment) starts at an address that is a multiple of 4. It then adds 3 padding bytes after \`c\` to align the overall struct size to a multiple of 4.

### Reducing Padding
You can optimize struct size by reordering members. Grouping larger types first minimizes alignment gaps:
\`struct Optimized {\`
\`  int b;  // 4 bytes\`
\`  char a; // 1 byte\`
\`  char c; // 1 byte\`
\`}; // Size is 8 bytes!\`

Unions never have internal padding between members because they all share a single starting address, although the union itself aligns to its largest member's requirement.`,
      codeSnippet: `#include <stdio.h>

struct Example {
  char a; // 1 byte
  int b;  // 4 bytes
  char c; // 1 byte
};

struct Optimized {
  int b;  // 4 bytes
  char a; // 1 byte
  char c; // 1 byte
};

union U {
  char a;
  int b;
  char c;
};

int main() {
  printf("Unoptimized Struct: %zu bytes\\n", sizeof(struct Example));
  printf("Optimized Struct: %zu bytes\\n", sizeof(struct Optimized));
  printf("Union size: %zu bytes\\n", sizeof(union U));
  return 0;
}`,
      codeOutput: "Unoptimized Struct: 12 bytes\nOptimized Struct: 8 bytes\nUnion size: 4 bytes",
      quiz: {
        question: "Why does the compiler insert padding bytes inside a structure?",
        options: [
          "To initialize variables to zero.",
          "To make code more readable during debugging.",
          "To align data to natural memory boundaries for faster CPU read access.",
          "To prevent memory leaks."
        ],
        correctAnswerIndex: 2,
        explanation: "CPUs access memory more efficiently in word-sized chunks (like 4 or 8 bytes). Aligning variables to multiples of their type size prevents the CPU from doing double read cycles."
      }
    }
  ]
};
