export const bitwiseOperatorsSection = {
  id: "bitwise-operators",
  title: "Bitwise Operators",
  topics: [
    {
      id: "bitwise-basics",
      title: "C Bitwise Operators",
      section: "Bitwise Operators",
      content: `Bitwise operators allow you to work directly with the bits (the 1s and 0s) that make up numbers in binary form. 

Every integer in a computer is represented using bits. Bitwise operators compare, combine, shift, or flip these individual bits.
* **Limitation:** Bitwise operations only work on integer types (such as \`int\`, \`char\`, or \`long\`).

### List of Bitwise Operators
| Operator | Name | Description | Example |
| :--- | :--- | :--- | :--- |
| **\`&\`** | AND | Sets each bit to 1 if both bits are 1 | \`a & b\` |
| **\`|\`** | OR | Sets each bit to 1 if at least one bit is 1 | \`a \| b\` |
| **\`^\`** | XOR | Sets each bit to 1 if only one of the bits is 1 | \`a ^ b\` |
| **\`~\`** | NOT | Inverts all the bits (0 becomes 1, 1 becomes 0) | \`~a\` |
| **\`<<\`** | Left Shift | Shifts bits to the left (multiplies by powers of 2) | \`a << 1\` |
| **\`>>\`** | Right Shift | Shifts bits to the right (divides by powers of 2) | \`a >> 1\` |

### Binary Operations Example
Using **a = 6** (\`0110\` in binary) and **b = 3** (\`0011\` in binary):
* \`a & b\` -> \`0010\` (Decimal: 2)
* \`a | b\` -> \`0111\` (Decimal: 7)
* \`a ^ b\` -> \`0101\` (Decimal: 5)
* \`~a\` -> \`...1001\` (Decimal: -7 on most systems due to two's complement representation)
* \`a << 1\` -> \`1100\` (Decimal: 12)
* \`a >> 1\` -> \`0011\` (Decimal: 3)

### Real-Life Example: Flags & Permissions
A common use-case of bitwise operations is packing multiple boolean permissions (flags) into a single integer to save memory and perform fast checks. For instance, defining \`READ = 1\` (0001), \`WRITE = 2\` (0010), and \`EXEC = 4\` (0100) allows combining permissions with OR (\`READ | WRITE\`) and checking permissions with AND (\`permissions & READ\`).`,
      codeSnippet: `#include <stdio.h>

// Flags and permissions definitions
#define READ  1  // 0001
#define WRITE 2  // 0010
#define EXEC  4  // 0100

int main() {
  int a = 6;  // 0110 in binary
  int b = 3;  // 0011 in binary

  // 1. Bitwise operations
  printf("a & b: %d\\n", a & b);   // 2 (0010)
  printf("a | b: %d\\n", a | b);   // 7 (0111)
  printf("a ^ b: %d\\n", a ^ b);   // 5 (0101)
  printf("~a: %d\\n", ~a);         // -7
  printf("a << 2: %d\\n", a << 2); // 24 (6 * 2^2)
  printf("a >> 1: %d\\n\\n", a >> 1); // 3 (6 / 2^1)

  // 2. Flags and Permissions check
  int userPermissions = READ | WRITE; // 0011 (can read and write)
  printf("User Permissions: %d\\n", userPermissions);

  if (userPermissions & READ) {
    printf("Read allowed\\n");
  }
  if (userPermissions & WRITE) {
    printf("Write allowed\\n");
  }
  if (userPermissions & EXEC) {
    printf("Execute allowed\\n");
  }

  return 0;
}`,
      codeOutput: "a & b: 2\na | b: 7\na ^ b: 5\n~a: -7\na << 2: 24\na >> 1: 3\n\nUser Permissions: 3\nRead allowed\nWrite allowed",
      quiz: {
        question: "What is the decimal result of the expression '5 << 2' using bitwise left-shift?",
        options: [
          "7",
          "10",
          "20",
          "2"
        ],
        correctAnswerIndex: 2,
        explanation: "Left shifting 5 (binary 00000101) by 2 bits results in binary 00010100 (which is 20 in decimal). This is equivalent to multiplying 5 by 2^2 (5 * 4 = 20)."
      }
    }
  ]
};
