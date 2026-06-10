export const fileHandlingSection = {
  id: "file-handling",
  title: "File Handling",
  topics: [
    {
      id: "file-basics",
      title: "File Handling & Creation",
      section: "File Handling",
      content: `In C, you can create, open, read, and write to files by declaring a pointer of type \`FILE\` and using the \`fopen()\` function:
\`FILE *fptr;\`
\`fptr = fopen(filename, mode);\`

\`FILE\` is a data type, and you create a pointer variable (\`fptr\`) to work with it.

### The fopen() Parameters
1. **\`filename\`**: The name of the actual file you want to open or create (e.g., \`filename.txt\`).
2. **\`mode\`**: A single character representing what you want to do with the file:
   * \`w\` - Writes to a file (and creates it if it doesn't exist).
   * \`a\` - Appends new data to a file.
   * \`r\` - Reads from a file.

### Create a File
To create a file, use the \`w\` mode inside the \`fopen()\` function. If the file does not exist, it will create one for you in the same directory as your C program.

### Specifying Folders (Paths)
To create/open a file in a specific folder, provide an absolute path. Remember to double escape backslashes (\`\\\\\`) in C strings:
\`fptr = fopen("C:\\\\myfolder\\\\filename.txt", "w");\``,
      codeSnippet: `#include <stdio.h>

int main() {
  FILE *fptr;

  // Create and open file in write mode
  fptr = fopen("filename.txt", "w");

  if (fptr == NULL) {
    printf("Error creating file!\\n");
    return 1;
  }

  printf("File created and opened successfully!\\n");

  // Close the file when finished
  fclose(fptr);
  return 0;
}`,
      codeOutput: "File created and opened successfully!",
      quiz: {
        question: "What is the purpose of using double backslashes (\\\\) when specifying a file path in a C string?",
        options: [
          "It represents a pointer to the folder.",
          "It escapes the backslash character so C reads it as a single backslash.",
          "It tells the compiler to search recursively.",
          "It is a required syntax for the OS, not the C compiler."
        ],
        correctAnswerIndex: 1,
        explanation: "In C strings, a backslash is an escape character. To write a literal backslash in a path, you must escape it with another backslash (\\\\)."
      }
    },
    {
      id: "file-write",
      title: "Write to a File",
      section: "File Handling",
      content: `To write content into a file, open it in writing (\`w\`) mode and use the \`fprintf()\` function.

\`fprintf()\` works just like \`printf()\`, but takes the file pointer (\`fptr\`) as its first argument:
\`fprintf(fptr, "Hello World!");\`

### Overwriting Warning
**Important:** If you write to a file that already exists, the old content is completely deleted, and the new content is inserted. Be careful not to accidentally erase existing files.`,
      codeSnippet: `#include <stdio.h>

int main() {
  FILE *fptr;

  // Open file in write mode (will erase existing contents)
  fptr = fopen("filename.txt", "w");

  if (fptr != NULL) {
    // Write to the file
    fprintf(fptr, "Hello World!");
    printf("Successfully wrote to the file.\\n");

    // Close the file
    fclose(fptr);
  } else {
    printf("Error opening file for writing.\\n");
  }
  return 0;
}`,
      codeOutput: "Successfully wrote to the file.",
      quiz: {
        question: "What happens if you open an existing file containing important text in write ('w') mode?",
        options: [
          "The program raises a runtime error.",
          "The new text is appended at the very end.",
          "The old content is deleted, overwriting the file.",
          "The file is opened as read-only."
        ],
        correctAnswerIndex: 2,
        explanation: "Opening a file in write ('w') mode immediately truncates or clears its content. Any existing data is deleted."
      }
    },
    {
      id: "file-append",
      title: "Append Content",
      section: "File Handling",
      content: `If you want to add content to a file without deleting its old content, open it using the append (\`a\`) mode.

The \`a\` mode opens the file and positions the file write cursor at the end of the file, allowing you to insert new text:
\`fprintf(fptr, "\\nHi everybody!");\``,
      codeSnippet: `#include <stdio.h>

int main() {
  FILE *fptr;

  // Open file in append mode
  fptr = fopen("filename.txt", "a");

  if (fptr != NULL) {
    // Append text (with a newline prefix)
    fprintf(fptr, "\\nHi everybody!");
    printf("Successfully appended text to the file.\\n");

    // Close the file
    fclose(fptr);
  } else {
    printf("Error opening file for appending.\\n");
  }
  return 0;
}`,
      codeOutput: "Successfully appended text to the file.",
      quiz: {
        question: "Which mode should you pass to fopen() to add text to the end of a file without destroying existing contents?",
        options: [
          "\"w\"",
          "\"r\"",
          "\"a\"",
          "\"w+\""
        ],
        correctAnswerIndex: 2,
        explanation: "\"a\" stands for 'append'. It leaves the original file content intact and writes new data at the end."
      }
    },
    {
      id: "file-read",
      title: "Read a File",
      section: "File Handling",
      content: `To read from a file, open it using the read (\`r\`) mode.

### Step-by-Step File Reading
1. Create a character buffer (string) big enough to hold the line content:
   \`char myString[100];\`
2. Use the \`fgets()\` function to read the file:
   \`fgets(myString, 100, fptr);\`

### Understanding fgets() Parameters
* **Parameter 1:** The buffer string where the content is stored (\`myString\`).
* **Parameter 2:** The maximum amount of data to read (should match buffer size, e.g., \`100\`).
* **Parameter 3:** The file pointer to read from (\`fptr\`).

### Reading Single vs. Multiple Lines
* **Single Line:** calling \`fgets()\` once reads only the first line of the file.
* **All Lines:** To read every line, place \`fgets()\` inside a \`while\` loop. The loop continues reading until \`fgets()\` hits the End-Of-File (EOF) and returns NULL.`,
      codeSnippet: `#include <stdio.h>

int main() {
  FILE *fptr;
  char myString[100];

  // Open file in read mode
  fptr = fopen("filename.txt", "r");

  if (fptr != NULL) {
    printf("File Content:\\n");
    
    // Read and print every line using a while loop
    while (fgets(myString, 100, fptr)) {
      printf("%s", myString);
    }
    printf("\\n");

    // Close the file
    fclose(fptr);
  } else {
    printf("File filename.txt not found (Make sure you wrote to it first!).\\n");
  }
  return 0;
}`,
      codeOutput: "File Content:\nHello World!\nHi everybody!\n",
      quiz: {
        question: "What does fgets() return when it reaches the end of the file (EOF) and has no more lines to read?",
        options: [
          "0",
          "EOF integer constant",
          "NULL",
          "An empty string"
        ],
        correctAnswerIndex: 2,
        explanation: "When fgets() encounters the end of the file or an error and reads no characters, it returns NULL, which terminates the while loop."
      }
    }
  ]
};
