export const stringsData = {
  id: "cpp-strings-section",
  title: "C++ Strings",
  subsections: [
    {
      id: "cpp-strings",
      title: "C++ Strings",
      category: "C++ Strings",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Strings" 
        },
        { 
          type: "paragraph", 
          text: "Strings are used for storing text/characters." 
        },
        { 
          type: "paragraph", 
          text: "For example, \"Hello World\" is a string." 
        },
        { 
          type: "paragraph", 
          text: "A string variable contains a collection of characters surrounded by double quotes (\"\"):" 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Example" 
        },
        { 
          type: "paragraph", 
          text: "Create a variable of type string and assign it a value:" 
        },
        {
          type: "code",
          filename: "declare_string.cpp",
          code: `string greeting = "Hello";`
        },
        { 
          type: "paragraph", 
          text: "To use strings, you must include an additional header file in the source code, the <string> library:" 
        },
        {
          type: "code",
          filename: "string_lib.cpp",
          code: `// Include the string library\n#include <string>\n\n// Create a string variable\nstring greeting = "Hello";\n\n// Print the string\ncout << greeting;`,
          result: "Hello"
        },
        { 
          type: "note", 
          text: "Note: Strings can contain multiple words, spaces, and punctuation:" 
        },
        {
          type: "code",
          filename: "string_sentence.cpp",
          code: `string greeting = "Hello and welcome!";\ncout << greeting;`,
          result: "Hello and welcome!"
        }
      ]
    },
    {
      id: "cpp-string-concat",
      title: "String Concatenation",
      category: "C++ Strings",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "String Concatenation" 
        },
        { 
          type: "paragraph", 
          text: "The + operator can be used between strings to add them together to make a new string. This is called concatenation:" 
        },
        {
          type: "code",
          filename: "concatenation.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string firstName = "John ";\n  string lastName = "Doe";\n  string fullName = firstName + lastName;\n  cout << fullName;\n  return 0;\n}`,
          result: "John Doe"
        },
        { 
          type: "paragraph", 
          text: "In the example above, we added a space after firstName to create a space between John and Doe on output. However, you could also add a space with quotes (\" \" or ' '):" 
        },
        {
          type: "code",
          filename: "concat_space.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string firstName = "John";\n  string lastName = "Doe";\n  string fullName = firstName + " " + lastName;\n  cout << fullName;\n  return 0;\n}`,
          result: "John Doe"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Append" 
        },
        { 
          type: "paragraph", 
          text: "A string in C++ is actually an object, which contain functions that can perform certain operations on strings. For example, you can also concatenate strings with the append() function:" 
        },
        {
          type: "code",
          filename: "append_func.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string firstName = "John ";\n  string lastName = "Doe";\n  string fullName = firstName.append(lastName);\n  cout << fullName;\n  return 0;\n}`,
          result: "John Doe"
        }
      ]
    },
    {
      id: "cpp-string-add-nums",
      title: "Adding Numbers and Strings",
      category: "C++ Strings",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Adding Numbers and Strings" 
        },
        { 
          type: "note", 
          text: "WARNING! C++ uses the + operator for both addition and concatenation. Numbers are added. Strings are concatenated." 
        },
        { 
          type: "paragraph", 
          text: "If you add two numbers, the result will be a number:" 
        },
        {
          type: "code",
          filename: "add_numbers.cpp",
          code: `int x = 10;\nint y = 20;\nint z = x + y;      // z will be 30 (an integer)`
        },
        { 
          type: "paragraph", 
          text: "If you add two strings, the result will be a string concatenation:" 
        },
        {
          type: "code",
          filename: "add_strings.cpp",
          code: `string x = "10";\nstring y = "20";\nstring z = x + y;   // z will be 1020 (a string)`
        },
        { 
          type: "paragraph", 
          text: "If you try to add a number to a string, an error occurs:" 
        },
        {
          type: "code",
          filename: "add_error.cpp",
          code: `string x = "10";\nint y = 20;\nstring z = x + y;   // Compiler error`
        }
      ]
    },
    {
      id: "cpp-string-length",
      title: "String Length",
      category: "C++ Strings",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "String Length" 
        },
        { 
          type: "paragraph", 
          text: "To get the length of a string, use the length() function:" 
        },
        {
          type: "code",
          filename: "string_length.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string txt = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";\n  cout << "The length of the txt string is: " << txt.length();\n  return 0;\n}`,
          result: "The length of the txt string is: 26"
        },
        { 
          type: "note", 
          text: "Tip: You might see some C++ programs that use the size() function to get the length of a string. This is just an alias of length(). It is completely up to you if you want to use length() or size():" 
        },
        {
          type: "code",
          filename: "string_size.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string txt = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";\n  cout << "The length of the txt string is: " << txt.size();\n  return 0;\n}`,
          result: "The length of the txt string is: 26"
        }
      ]
    },
    {
      id: "cpp-string-access",
      title: "Access Strings",
      category: "C++ Strings",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Access Strings" 
        },
        { 
          type: "paragraph", 
          text: "You can access the characters in a string by referring to its index number inside square brackets []." 
        },
        { 
          type: "paragraph", 
          text: "This example prints the first character in myString:" 
        },
        {
          type: "code",
          filename: "access_first.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string myString = "Hello";\n  cout << myString[0];\n  return 0;\n}`,
          result: "H"
        },
        { 
          type: "note", 
          text: "Note: String indexes start with 0: [0] is the first character. [1] is the second character, etc." 
        },
        { 
          type: "paragraph", 
          text: "This example prints the second character in myString:" 
        },
        {
          type: "code",
          filename: "access_second.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string myString = "Hello";\n  cout << myString[1];\n  return 0;\n}`,
          result: "e"
        },
        { 
          type: "paragraph", 
          text: "To print the last character of a string, you can use the following code:" 
        },
        {
          type: "code",
          filename: "access_last.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string myString = "Hello";\n  cout << myString[myString.length() - 1];\n  return 0;\n}`,
          result: "o"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Change String Characters" 
        },
        { 
          type: "paragraph", 
          text: "To change the value of a specific character in a string, refer to the index number, and use single quotes:" 
        },
        {
          type: "code",
          filename: "change_char.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string myString = "Hello";\n  myString[0] = 'J';\n  cout << myString;\n  return 0;\n}`,
          result: "Jello"
        }
      ]
    },
    {
      id: "cpp-string-special-chars",
      title: "Strings - Special Characters",
      category: "C++ Strings",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Strings - Special Characters" 
        },
        { 
          type: "paragraph", 
          text: "Because strings must be written within quotes, C++ will misunderstand this string, and generate an error:" 
        },
        {
          type: "code",
          filename: "string_error.cpp",
          code: `string txt = "We are the so-called "Vikings" from the north.";`
        },
        { 
          type: "paragraph", 
          text: "The solution to avoid this problem, is to use the backslash escape character." 
        },
        { 
          type: "paragraph", 
          text: "The backslash (\\) escape character turns special characters into string characters:" 
        },
        {
          type: "table",
          headers: ["Escape character", "Result", "Description"],
          rows: [
            ["\\'", "'", "Single quote"],
            ["\\\"", "\"", "Double quote"],
            ["\\\\", "\\", "Backslash"]
          ]
        },
        { 
          type: "paragraph", 
          text: "The sequence \\\" inserts a double quote in a string:" 
        },
        {
          type: "code",
          filename: "escape_double.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string txt = "We are the so-called \\"Vikings\\" from the north.";\n  cout << txt;\n  return 0;\n}`,
          result: "We are the so-called \"Vikings\" from the north."
        },
        { 
          type: "paragraph", 
          text: "The sequence \\' inserts a single quote in a string:" 
        },
        {
          type: "code",
          filename: "escape_single.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string txt = "It\\'s alright.";\n  cout << txt;\n  return 0;\n}`,
          result: "It's alright."
        },
        { 
          type: "paragraph", 
          text: "The sequence \\\\ inserts a single backslash in a string:" 
        },
        {
          type: "code",
          filename: "escape_backslash.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string txt = "The character \\\\ is called backslash.";\n  cout << txt;\n  return 0;\n}`,
          result: "The character \\ is called backslash."
        },
        { 
          type: "paragraph", 
          text: "Other popular escape characters in C++ are:" 
        },
        {
          type: "table",
          headers: ["Escape Character", "Result"],
          rows: [
            ["\\n", "New Line"],
            ["\\t", "Tab"]
          ]
        }
      ]
    },
    {
      id: "cpp-string-user-input",
      title: "User Input Strings",
      category: "C++ Strings",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "User Input Strings" 
        },
        { 
          type: "paragraph", 
          text: "It is possible to use the extraction operator >> on cin to store a string entered by a user:" 
        },
        {
          type: "code",
          filename: "input_string.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string firstName;\n  cout << "Type your first name: ";\n  cin >> firstName;\n  cout << "Your name is: " << firstName;\n  return 0;\n}`
        },
        { 
          type: "paragraph", 
          text: "However, cin considers a space (whitespace, tabs, etc) as a terminating character, which means that it can only store a single word (even if you type many words):" 
        },
        {
          type: "code",
          filename: "input_fullname_error.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string fullName;\n  cout << "Type your full name: ";\n  cin >> fullName;\n  cout << "Your name is: " << fullName;\n  return 0;\n}`
        },
        { 
          type: "paragraph", 
          text: "From the example above, you would expect the program to print \"John Doe\", but it only prints \"John\"." 
        },
        { 
          type: "paragraph", 
          text: "That's why, when working with strings, we often use the getline() function to read a line of text. It takes cin as the first parameter, and the string variable as second:" 
        },
        {
          type: "code",
          filename: "input_getline.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string fullName;\n  cout << "Type your full name: ";\n  getline(cin, fullName);\n  cout << "Your name is: " << fullName;\n  return 0;\n}`
        }
      ]
    },
    {
      id: "cpp-string-omitting-namespace",
      title: "Omitting Namespace",
      category: "C++ Strings",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Omitting Namespace" 
        },
        { 
          type: "paragraph", 
          text: "You might see some C++ programs that run without the standard namespace library. The using namespace std line can be omitted and replaced with the std keyword, followed by the :: operator for string (and cout) objects:" 
        },
        {
          type: "code",
          filename: "omit_namespace.cpp",
          code: `#include <iostream>\n#include <string>\n\nint main() {\n  std::string greeting = "Hello";\n  std::cout << greeting;\n  return 0;\n}`,
          result: "Hello"
        }
      ]
    }
  ]
};
