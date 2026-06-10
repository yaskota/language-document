export const stringsSection = {
  id: "strings",
  title: "Strings",
  topics: [
    {
      id: "strings-intro",
      title: "Strings",
      section: "Strings",
      content: `Strings are used for storing text/characters. For example, "Hello World" is a string of characters.

Unlike many other programming languages, C does not have a String type to easily create string variables. Instead, you must use the \`char\` type and create an array of characters to make a string in C:
\`char greetings[] = "Hello World!";\`

**Note:** You must use double quotes \`""\` for string literals.

To output the string, you can use the \`printf()\` function together with the format specifier \`%s\` to tell C that we are working with strings:
\`printf("%s", greetings);\`

### Access Strings
Since strings are actually arrays in C, you can access a string by referring to its index number inside square brackets \`[]\`. Remember to use \`%c\` format specifier to print a single character:
\`printf("%c", greetings[0]);\`

### Modify Strings
To change the value of a specific character in a string, refer to the index number, and use single quotes:
\`greetings[0] = 'J';\`

### Loop Through a String
You can loop through the characters of a string using a \`for\` loop. Just like with arrays, you should use the \`sizeof\` formula (instead of manually writing the size of the array in the loop condition) to make the loop more sustainable.

### Another Way of Creating Strings
In the examples above, we used a "string literal" to create a string variable. This is the easiest way to create a string in C.

You can also create a string with a set of characters. When doing this, you must include the \`\\0\` character (null terminating character) at the end to tell C that the string ends here:
\`char greetings[] = {'H', 'e', 'l', 'l', 'o', ' ', 'W', 'o', 'r', 'l', 'd', '!', '\\0'};\`

### Differences
The first method is easier to write, and you do not have to include the \`\\0\` character, as C will do it for you. 

The size of both arrays is the same: they both have 13 characters (including spaces and the \`\\0\` character).`,
      codeSnippet: `#include <stdio.h>

int main() {
  // Example 1: Creation and access
  char greetings[] = "Hello World!";
  printf("String: %s\\n", greetings);
  printf("First character: %c\\n", greetings[0]);

  // Example 2: Modify string
  greetings[0] = 'J';
  printf("Modified: %s\\n", greetings);

  // Example 3: Loop through a string using sizeof
  printf("Looping characters:\\n");
  char carName[] = "Volvo";
  int length = sizeof(carName) / sizeof(carName[0]);
  int i;
  for (i = 0; i < length; i++) {
    printf("Char: %c\\n", carName[i]);
  }

  // Example 4: Array of chars with null-terminator
  char greetings2[] = {'H', 'e', 'l', 'l', 'o', '\\0'};
  printf("Greetings2: %s\\n", greetings2);
  printf("Size of greetings: %zu\\n", sizeof(greetings));
  printf("Size of greetings2: %zu\\n", sizeof(greetings2));
  return 0;
}`,
      codeOutput: "String: Hello World!\nFirst character: H\nModified: Jello World!\nLooping characters:\nChar: V\nChar: o\nChar: l\nChar: v\nChar: o\nGreetings2: Hello\nSize of greetings: 13\nSize of greetings2: 6",
      quiz: {
        question: "Why must you include the '\\0' character at the end when declaring a string as an array of individual char literals?",
        options: [
          "It initializes the memory address of the first character.",
          "It acts as the null-terminating character to signal the end of the string.",
          "It tells the compiler to allocate double byte memory space.",
          "It checks for compilation errors inside the array."
        ],
        correctAnswerIndex: 1,
        explanation: "When creating a string element-by-element, C does not automatically append the null-terminator. You must include '\\0' manually to prevent the program from reading past the end of the array."
      }
    },
    {
      id: "string-specials",
      title: "Special Characters",
      section: "Strings",
      content: `Because strings must be written within double quotes, C will misunderstand this string, and generate an error:
\`char txt[] = "We are the so-called "Vikings" from the north.";\`

To avoid this problem, use the **backslash escape character**. The backslash \`\\\` escape character turns special characters into string characters:

| Escape character | Result | Description |
| :--- | :--- | :--- |
| \\' | ' | Single quote |
| \\" | " | Double quote |
| \\\\ | \\ | Backslash |

Other popular escape characters in C are:
* \`\\n\` - New Line
* \`\\t\` - Tab
* \`\\0\` - Null`,
      codeSnippet: `#include <stdio.h>

int main() {
  // Double Quote Escape
  char txt1[] = "We are the so-called \\"Vikings\\" from the north.";
  printf("%s\\n", txt1);

  // Single Quote Escape
  char txt2[] = "It\\'s alright.";
  printf("%s\\n", txt2);

  // Backslash Escape
  char txt3[] = "The character \\\\ is called backslash.";
  printf("%s\\n", txt3);

  // Tab & Newline Escape
  printf("Line1\\tTabbed\\nLine2");
  return 0;
}`,
      codeOutput: "We are the so-called \"Vikings\" from the north.\nIt's alright.\nThe character \\ is called backslash.\nLine1	Tabbed\nLine2",
      quiz: {
        question: "Which escape sequence is used to insert a single backslash character into a C string literal?",
        options: [
          "\\",
          "\\\\",
          "\\/",
          "\\b"
        ],
        correctAnswerIndex: 1,
        explanation: "A single backslash starts an escape sequence. To display a literal backslash, you must escape it with another backslash: '\\\\'."
      }
    },
    {
      id: "string-functions",
      title: "String Functions",
      section: "Strings",
      content: `C has many useful string functions to perform operations on strings. To use them, you must include the \`<string.h>\` header file in your program:
\`#include <string.h>\`

### String Length
To get the length of a string, use the \`strlen()\` function:
\`strlen(alphabet);\`

**Note:** \`sizeof\` and \`strlen\` behave differently:
* \`strlen()\` returns the length of the string (excluding the null terminator \`\\0\`).
* \`sizeof()\` returns the total memory size in bytes allocated for the array, including the null terminator \`\\0\` (and any unused pre-allocated spaces).

For example, \`char alphabet[50] = "ABC"\` has \`strlen(alphabet) = 3\` and \`sizeof(alphabet) = 50\`.

### Concatenate Strings
To concatenate (combine) two strings, you can use the \`strcat()\` function. The result is stored in the first string:
\`strcat(str1, str2);\`

**Note:** The size of the destination string (\`str1\`) should be large enough to store both strings combined.

### Copy Strings
To copy the value of one string to another, you can use the \`strcpy()\` function:
\`strcpy(str2, str1);\`

**Note:** The size of the destination string (\`str2\`) should be large enough to store the copied string.

### Compare Strings
To compare two strings, you can use the \`strcmp()\` function. It returns \`0\` if the two strings are equal, otherwise a non-zero value:
\`strcmp(str1, str2);\``,
      codeSnippet: `#include <stdio.h>
#include <string.h>

int main() {
  char alphabet[50] = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  printf("strlen: %zu\\n", strlen(alphabet));   // 26
  printf("sizeof: %zu\\n", sizeof(alphabet));   // 50

  // Concatenate
  char str1[20] = "Hello ";
  char str2[] = "World!";
  strcat(str1, str2);
  printf("Concatenated: %s\\n", str1);

  // Copy
  char str3[20];
  strcpy(str3, str1);
  printf("Copied: %s\\n", str3);

  // Compare
  char s1[] = "Hello";
  char s2[] = "Hello";
  char s3[] = "Hi";
  printf("Compare s1 & s2: %d\\n", strcmp(s1, s2)); // Returns 0
  printf("Compare s1 & s3: %d\\n", strcmp(s1, s3)); // Returns non-zero
  return 0;
}`,
      codeOutput: "strlen: 26\nsizeof: 50\nConcatenated: Hello World!\nCopied: Hello World!\nCompare s1 & s2: 0\nCompare s1 & s3: -4",
      quiz: {
        question: "If 'char s[30] = \"Hi\";' is declared, what will strlen(s) and sizeof(s) return respectively?",
        options: [
          "2 and 3",
          "3 and 30",
          "2 and 30",
          "30 and 30"
        ],
        correctAnswerIndex: 2,
        explanation: "strlen(s) returns the number of characters in the string (\"Hi\") which is 2. sizeof(s) returns the total declared size of the char array in memory, which is 30 bytes."
      }
    },
    {
      id: "string-manipulation",
      title: "String Manipulation",
      section: "Strings",
      content: `Manipulating strings manually is essential to master C pointers and bounds control, as strings in C are simply pointers to memory arrays.

Common procedures include reversing a string, checking for palindromes, and converting cases without standard library assistance.`,
      codeSnippet: `#include <stdio.h>

int main() {
    char text[] = "c language";
    // Convert to upper case manually
    for (int i = 0; text[i] != '\\0'; i++) {
        if (text[i] >= 'a' && text[i] <= 'z') {
            text[i] = text[i] - 32; // ASCII conversion diff
        }
    }
    printf("Capitalized: %s\\n", text);
    return 0;
}`,
      codeOutput: "Capitalized: C LANGUAGE",
      quiz: {
        question: "How is the end of a string recognized in C?",
        options: [
          "By looking at the size of the array",
          "By a trailing space character ' '",
          "By the null terminator character '\\0'",
          "By checking if the pointer is NULL"
        ],
        correctAnswerIndex: 2,
        explanation: "C strings are null-terminated. Compilers and standard functions look for the character value 0 (represented as '\\0') to determine string boundaries."
      }
    },
    {
      id: "string-programs",
      title: "String Programs",
      section: "Strings",
      content: `Analyzing occurrences, counting vowels, or checking balance of brackets are standard algorithmic assignments involving C strings.

Let's study counting vowels in a string manually.`,
      codeSnippet: `#include <stdio.h>

int main() {
    char str[] = "Developer";
    int vowels = 0;
    
    for (int i = 0; str[i] != '\\0'; i++) {
        char ch = str[i];
        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u' ||
            ch == 'A' || ch == 'E' || ch == 'I' || ch == 'O' || ch == 'U') {
            vowels++;
        }
    }
    printf("Vowels in 'Developer': %d\\n", vowels);
    return 0;
}`,
      codeOutput: "Vowels in 'Developer': 4",
      quiz: {
        question: "If a string is defined as: char s[10] = 'Hi'; what is stored at index 2?",
        options: [
          "A blank character ' '",
          "The null terminator '\\0'",
          "Garbage value",
          "Compilation error"
        ],
        correctAnswerIndex: 1,
        explanation: "The characters 'H' and 'i' are stored at indices 0 and 1. C automatically terminates the string with '\\0' at index 2."
      }
    }
  ]
};
