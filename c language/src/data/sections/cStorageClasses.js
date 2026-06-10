export const cStorageClassesSection = {
  id: "storage-classes",
  title: "Storage Classes",
  topics: [
    {
      id: "storage-classes-basics",
      title: "Storage Classes",
      section: "Storage Classes",
      content: `Storage classes in C define the lifetime (how long a variable remains in memory), visibility (scope/where it can be accessed), and memory location (RAM or CPU registers) of variables.

There are four main storage class specifiers in C:
1. **\`auto\`**
2. **\`static\`**
3. **\`register\`**
4. **\`extern\`**

### Difference Between Scope and Storage Classes
* **Scope:** Defines *where* a variable can be referenced (e.g. local vs global).
* **Storage Class:** Defines *how long* it lasts in memory (lifetime) and *where* it is physically stored.

---

### auto
The \`auto\` keyword is the default for all local variables declared inside a function or block. It is rarely written explicitly because local variables are \`auto\` by default.
\`auto int x = 50; // Identical to: int x = 50;\`

### static
The \`static\` keyword changes both lifetime and visibility depending on where it's used:
1. **Static Local Variables:** Keep their value between function calls. They are initialized only once and live until the program terminates.
2. **Static Global Variables/Functions:** Restrict visibility. They can only be accessed within the file they are defined in, preventing name collisions across different files.`,
      codeSnippet: `#include <stdio.h>

void count() {
  // Static variable retains its value across function calls
  static int myNum = 0; 
  myNum++;
  printf("num = %d\\n", myNum);
}

int main() {
  auto int x = 50; // Local variable using auto
  printf("Auto variable x: %d\\n\\n", x);

  // Call static count function
  count();
  count();
  count();
  return 0;
}`,
      codeOutput: "Auto variable x: 50\n\nnum = 1\nnum = 2\nnum = 3",
      quiz: {
        question: "Which storage class specifier allows a local variable to retain its value even after the function block exits?",
        options: [
          "auto",
          "register",
          "static",
          "extern"
        ],
        correctAnswerIndex: 2,
        explanation: "A static local variable is allocated in the data segment (rather than the stack), allowing it to persist and retain its value between successive function calls."
      }
    }
  ]
};
