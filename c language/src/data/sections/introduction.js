export const introductionSection = {
  id: "introduction",
  title: "Introduction",
  topics: [
    {
      id: "what-is-c",
      title: "What is C?",
      section: "Introduction",
      content: `C is a general-purpose programming language created by Dennis Ritchie at Bell Labs in 1972.

It is popular because it is fast, widely supported, and helps you understand how programs work "under the hood".

The main reason for its popularity is because it is a fundamental language in the field of computer science.

C is closely connected to UNIX, because much of UNIX was written in C.

### What is C used for?
C is often used to create programs that need to run fast and work closely with the computer.
* Operating systems, such as parts of Windows, Linux, and macOS
* Programs inside devices like cars, TVs, and home electronics
* Software that needs to be fast, including databases and system tools
* Game engines and programs that handle graphics
* Core libraries that other programming languages rely on

For curious learners: C has different language standards (like C90, C99, C11, C17, and newer versions). This tutorial focuses on modern, widely supported C, and we point out important differences when it matters.

### Why Learn C?
* It is one of the most widely used programming languages
* If you know C, you will have no problem learning other popular programming languages such as Java, Python, C++, C#, etc, as the syntax is similar
* It helps you understand memory, performance, and how computers handle data
* C is very versatile; it can be used in both applications and technologies

### Difference between C and C++
* C++ was developed as an extension of C, and the syntax is often similar
* C is mainly a procedural language (you build programs with functions)
* C++ supports classes and objects (often used for object-oriented programming)`,
      codeSnippet: `#include <stdio.h>

int main() {
  char name[] = "John";
  printf("Hello %s", name);
  return 0;
}`,
      codeOutput: "Hello John",
      quiz: {
        question: "Who created the C programming language and in which year?",
        options: [
          "Dennis Ritchie in 1972",
          "Bjarne Stroustrup in 1985",
          "Ken Thompson in 1969",
          "Linus Torvalds in 1991"
        ],
        correctAnswerIndex: 0,
        explanation: "C was created by Dennis Ritchie at Bell Labs in 1972."
      }
    },
    {
      id: "history-of-c",
      title: "History of C",
      section: "Introduction",
      content: `C was designed and written by **Dennis Ritchie** at Bell Laboratories between 1969 and 1973.

### Timeline
* **1972:** C is created by Dennis Ritchie, drawing heavily from ALGOL, BCPL, and B (created by Ken Thompson).
* **1978:** Brian Kernighan and Dennis Ritchie publish the first edition of "The C Programming Language" (known as K&R C).
* **1989:** The American National Standards Institute (ANSI) formalizes C, resulting in the **C89** standard.
* **1999:** Standard revised as **C99**, introducing inline functions, new data types, and designated initializers.
* **2011 & beyond:** Further revisions (C11, C17, C23) add modern compiler optimizations, safety features, and multi-threading capabilities.`,
      codeSnippet: `#include <stdio.h>

int main() {
    printf("C language was created by Dennis Ritchie in 1972.\\n");
    return 0;
}`,
      codeOutput: "C language was created by Dennis Ritchie in 1972.",
      quiz: {
        question: "Who is credited with the creation of the C programming language?",
        options: [
          "Bjarne Stroustrup",
          "Ken Thompson",
          "Dennis Ritchie",
          "Guido van Rossum"
        ],
        correctAnswerIndex: 2,
        explanation: "Dennis Ritchie created the C language at AT&T Bell Laboratories to develop the UNIX operating system."
      }
    },
    {
      id: "features-of-c",
      title: "Features of C",
      section: "Introduction",
      content: `C offers features that make it a favorite for operating systems, game engines, graphics engines, and microcontrollers.

### Major Features of C
1. **Simple and Efficient:** The keyword count is small (only 32 in ANSI C), making learning and compiling fast.
2. **Memory Access (Pointers):** C provides direct access to hardware memory addresses via pointers.
3. **Rich Library Support:** Standard C libraries provide powerful built-in functions for I/O, math, memory, and string operations.
4. **Dynamic Memory Allocation:** Allocate memory at runtime using \`malloc()\`, \`calloc()\`, \`realloc()\`, and free with \`free()\`.
5. **Recursion:** Functions can call themselves, enabling elegant solutions to mathematical algorithms.`,
      codeSnippet: `#include <stdio.h>

int main() {
    // C is case-sensitive and uses semi-colons to end statements
    int featuresCount = 32;
    printf("ANSI C has %d core keywords.\\n", featuresCount);
    return 0;
}`,
      codeOutput: "ANSI C has 32 core keywords.",
      quiz: {
        question: "Which of the following is NOT a feature of C?",
        options: [
          "Automatic garbage collection",
          "Direct memory management (pointers)",
          "Rich standard libraries",
          "Portability"
        ],
        correctAnswerIndex: 0,
        explanation: "C does not have automatic garbage collection. Programmers must manually allocate and deallocate memory using functions like malloc() and free()."
      }
    }
  ]
};
