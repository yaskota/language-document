export const enumsSection = {
  id: "enums",
  title: "Enums",
  topics: [
    {
      id: "enum-basics",
      title: "C Enums",
      section: "Enums",
      content: `An enum (short for "enumeration", meaning "specifically listed") is a special user-defined type that represents a group of constants (unchangeable values).

To create an enum, use the \`enum\` keyword, followed by the name of the enum, and separate the enum items with a comma:
\`enum Level {\`
\`  LOW,\`
\`  MEDIUM,\`
\`  HIGH\`
\`};\`
*Note: The last item does not need a comma. It is not required to use uppercase names, but it is considered standard best practice.*

### Accessing Enums
To access the enum, you must create a variable of it. Inside your functions, specify the \`enum\` keyword, followed by the enum type and your variable name:
\`enum Level myVar = MEDIUM;\`

### Default Values
By default, the first item (\`LOW\`) has the value **0**, the second (\`MEDIUM\`) has the value **1**, the third (\`HIGH\`) has the value **2**, and so on. If you print the enum variable, it will output its integer value.`,
      codeSnippet: `#include <stdio.h>

enum Level {
  LOW,
  MEDIUM,
  HIGH
};

int main() {
  // Create an enum variable and assign a value to it
  enum Level myVar = MEDIUM;

  // Print the enum variable (outputs 1 because MEDIUM is 1)
  printf("Enum value: %d\\n", myVar);

  return 0;
}`,
      codeOutput: "Enum value: 1",
      quiz: {
        question: "By default, what is the integer value of the first item defined inside a C enum?",
        options: [
          "1",
          "-1",
          "0",
          "Null"
        ],
        correctAnswerIndex: 2,
        explanation: "By default, the items inside a C enum are indexed starting from 0 and increment by 1 for each subsequent member."
      }
    },
    {
      id: "enum-values",
      title: "Change Values",
      section: "Enums",
      content: `You can easily customize the integer values of enum members to make them match your program's logic:

\`enum Level {\`
\`  LOW = 25,\`
\`  MEDIUM = 50,\`
\`  HIGH = 75\`
\`};\`

### Automatic Updates
If you assign a value to a specific enum item, all subsequent items that do not have values explicitly assigned will increment by 1 starting from that value:
\`enum Level {\`
\`  LOW = 5,\`
\`  MEDIUM, // Automatically becomes 6\`
\`  HIGH   // Automatically becomes 7\`
\`};\``,
      codeSnippet: `#include <stdio.h>

enum customLevel {
  LOW = 25,
  MEDIUM = 50,
  HIGH = 75
};

enum autoLevel {
  START = 5,
  MIDDLE, // 6
  END     // 7
};

int main() {
  enum customLevel l1 = HIGH;
  enum autoLevel l2 = MIDDLE;

  printf("Custom HIGH: %d\\n", l1);
  printf("Auto MIDDLE: %d\\n", l2);
  return 0;
}`,
      codeOutput: "Custom HIGH: 75\nAuto MIDDLE: 6",
      quiz: {
        question: "If an enum is declared as 'enum Status { OK = 10, PENDING, ERROR = 20 };', what is the value of 'PENDING'?",
        options: [
          "0",
          "11",
          "21",
          "Invalid"
        ],
        correctAnswerIndex: 1,
        explanation: "Since OK is explicitly set to 10, the next item, PENDING, automatically increments by 1 to become 11."
      }
    },
    {
      id: "enum-switch",
      title: "Enum in Switch",
      section: "Enums",
      content: `Enums are incredibly useful in \`switch\` statements because they improve code readability, replacing cryptic number cases with descriptive words.

Instead of writing \`case 1:\` or \`case 2:\`, you can write check blocks directly against the enum constant tokens.`,
      codeSnippet: `#include <stdio.h>

enum Level {
  LOW = 1,
  MEDIUM,
  HIGH
};

int main() {
  enum Level myVar = MEDIUM;

  switch (myVar) {
    case LOW:
      printf("Low Level\\n");
      break;
    case MEDIUM:
      printf("Medium Level\\n");
      break;
    case HIGH:
      printf("High Level\\n");
      break;
  }
  return 0;
}`,
      codeOutput: "Medium Level",
      quiz: {
        question: "What is a major design benefit of using enums in switch statements?",
        options: [
          "It optimizes CPU execution speeds.",
          "It forces the compiler to inline the switch.",
          "It replaces magic numbers with self-documenting descriptive names.",
          "It permits strings in switch case conditions."
        ],
        correctAnswerIndex: 2,
        explanation: "Using enums replaces meaningless integer codes (magic numbers) in case labels with readable constants, making code clearer."
      }
    },
    {
      id: "enum-typedef",
      title: "typedef with Enum",
      section: "Enums",
      content: `You can use the \`typedef\` keyword with enums to omit the repetitive \`enum\` keyword when declaring enum variables.

### Comparison
* **Without typedef:**
  \`enum Day { MON, TUE, WED };\`
  \`enum Day today = WED;\`

* **With typedef:**
  \`typedef enum { MON, TUE, WED } Day;\`
  \`Day today = WED;\`

Both versions work exactly the same, but the \`typedef\` version produces cleaner, more succinct code.`,
      codeSnippet: `#include <stdio.h>

// Declare enum using typedef
typedef enum {
  MON, 
  TUE, 
  WED, 
  THU, 
  FRI, 
  SAT, 
  SUN
} Day;

int main() {
  Day today = WED;

  if (today == WED) {
    printf("It is Wednesday!\\n");
  } else {
    printf("It is some other day.\\n");
  }
  return 0;
}`,
      codeOutput: "It is Wednesday!",
      quiz: {
        question: "Which of the following correctly defines a typedef alias 'Color' for an anonymous enum?",
        options: [
          "Color typedef enum { RED, GREEN };",
          "typedef enum { RED, GREEN } Color;",
          "typedef Color enum { RED, GREEN };",
          "enum Color { RED, GREEN } typedef;"
        ],
        correctAnswerIndex: 1,
        explanation: "The correct syntax begins with 'typedef enum { ... }' followed by the desired alias name 'Color' and a semicolon."
      }
    }
  ]
};
