export const outputData = {
  id: "cpp-output-section",
  title: "C++ Output",
  subsections: [
    {
      id: "cpp-output-text",
      title: "C++ Output (Print Text)",
      category: "C++ Output",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Output (Print Text)" 
        },
        { 
          type: "paragraph", 
          text: "The cout object, together with the << operator, is used to output values and print text." 
        },
        { 
          type: "paragraph", 
          text: "Just remember to surround the text with double quotes (\"\"):" 
        },
        {
          type: "code",
          filename: "print_text.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello World!";\n  return 0;\n}`,
          result: "Hello World!"
        },
        { 
          type: "paragraph", 
          text: "You can add as many cout objects as you want. However, note that it does not insert a new line at the end of the output:" 
        },
        {
          type: "code",
          filename: "multiple_cout.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello World!";\n  cout << "I am learning C++";\n  return 0;\n}`,
          result: "Hello World!I am learning C++"
        }
      ]
    },
    {
      id: "cpp-print-numbers",
      title: "C++ Print Numbers",
      category: "C++ Output",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Print Numbers" 
        },
        { 
          type: "paragraph", 
          text: "You can also use cout to print numbers." 
        },
        { 
          type: "paragraph", 
          text: "However, unlike text, we don't put numbers inside double quotes:" 
        },
        {
          type: "code",
          filename: "print_number.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << 3;\n  return 0;\n}`,
          result: "3"
        }
      ]
    },
    {
      id: "cpp-new-lines",
      title: "New Lines",
      category: "C++ Output",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "New Lines" 
        },
        { 
          type: "paragraph", 
          text: "To insert a new line in your output, you can use the \\n character:" 
        },
        {
          type: "code",
          filename: "newline_example.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello World! \\n";\n  cout << "I am learning C++";\n  return 0;\n}`,
          result: "Hello World! \nI am learning C++"
        },
        { 
          type: "paragraph", 
          text: "You can also use another << operator and place the \\n character after the text, like this:" 
        },
        {
          type: "code",
          filename: "newline_operator.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello World!" << "\\n";\n  cout << "I am learning C++";\n  return 0;\n}`,
          result: "Hello World!\nI am learning C++"
        },
        { 
          type: "note", 
          text: "Tip: Two \\n characters after each other will create a blank line:" 
        },
        {
          type: "code",
          filename: "double_newline.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello World!" << "\\n\\n";\n  cout << "I am learning C++";\n  return 0;\n}`,
          result: "Hello World!\n\nI am learning C++"
        },
        { 
          type: "paragraph", 
          text: "Another way to insert a new line, is with the endl manipulator:" 
        },
        {
          type: "code",
          filename: "endl_manipulator.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello World!" << endl;\n  cout << "I am learning C++";\n  return 0;\n}`,
          result: "Hello World!\nI am learning C++"
        },
        { 
          type: "paragraph", 
          text: "Both \\n and endl are used to break lines. However, \\n is most used." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "But what is \\n exactly?" 
        },
        { 
          type: "paragraph", 
          text: "The newline character (\\n) is called an escape sequence, and it forces the cursor to change its position to the beginning of the next line on the screen. This results in a new line." 
        },
        { 
          type: "paragraph", 
          text: "Examples of other valid escape sequences are:" 
        },
        {
          type: "table",
          headers: ["Escape Sequence", "Description"],
          rows: [
            ["\\t", "Creates a horizontal tab"],
            ["\\\\", "Inserts a backslash character (\\)"],
            ["\\\"", "Inserts a double quote character"]
          ]
        }
      ]
    }
  ]
};
