export const variablesData = {
  id: "cpp-variables-section",
  title: "C++ Variables",
  subsections: [
    {
      id: "cpp-variables",
      title: "C++ Variables",
      category: "C++ Variables",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Variables" 
        },
        { 
          type: "paragraph", 
          text: "Variables are containers for storing data values." 
        },
        { 
          type: "paragraph", 
          text: "In C++, there are different types of variables (defined with different keywords), for example:" 
        },
        {
          type: "list",
          items: [
            "int - stores integers (whole numbers), without decimals, such as 123 or -123",
            "double - stores floating point numbers, with decimals, such as 19.99 or -19.99",
            "char - stores single characters, such as 'a' or 'B'. Char values are surrounded by single quotes",
            "string - stores text, such as \"Hello World\". String values are surrounded by double quotes",
            "bool - stores values with two states: true or false"
          ]
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Declaring (Creating) Variables" 
        },
        { 
          type: "paragraph", 
          text: "To create a variable, specify the type and assign it a value:" 
        },
        {
          type: "heading",
          level: 3,
          text: "Syntax"
        },
        {
          type: "code",
          filename: "Syntax",
          code: "type variableName = value;"
        },
        { 
          type: "paragraph", 
          text: "Where type is one of C++ types (such as int), and variableName is the name of the variable (such as x or myName). The equal sign is used to assign values to the variable." 
        },
        { 
          type: "paragraph", 
          text: "To create a variable that should store a number, look at the following example:" 
        },
        {
          type: "code",
          filename: "create_variable.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int myNum = 15;\n  cout << myNum;\n  return 0;\n}`,
          result: "15"
        },
        { 
          type: "paragraph", 
          text: "You can also declare a variable without assigning the value, and assign the value later:" 
        },
        {
          type: "code",
          filename: "declare_later.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int myNum;\n  myNum = 15;\n  cout << myNum;\n  return 0;\n}`,
          result: "15"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Changing Variable Values" 
        },
        { 
          type: "paragraph", 
          text: "Note that if you assign a new value to an existing variable, it will overwrite the previous value:" 
        },
        {
          type: "code",
          filename: "overwrite_value.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int myNum = 15;  // myNum is 15\n  myNum = 10;  // Now myNum is 10\n  cout << myNum;  // Outputs 10\n  return 0;\n}`,
          result: "10"
        }
      ]
    },
    {
      id: "cpp-variables-many",
      title: "Declare Many Variables",
      category: "C++ Variables",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Declare Many Variables" 
        },
        { 
          type: "paragraph", 
          text: "To declare more than one variable of the same type, use a comma-separated list:" 
        },
        {
          type: "code",
          filename: "declare_many.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int x = 5, y = 6, z = 50;\n  cout << x + y + z;\n  return 0;\n}`,
          result: "61"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "One Value to Multiple Variables" 
        },
        { 
          type: "paragraph", 
          text: "You can also assign the same value to multiple variables in one line:" 
        },
        {
          type: "code",
          filename: "one_value_to_multiple.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int x, y, z;\n  x = y = z = 50;\n  cout << x + y + z;\n  return 0;\n}`,
          result: "150"
        }
      ]
    },
    {
      id: "cpp-identifiers",
      title: "C++ Identifiers",
      category: "C++ Variables",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Identifiers" 
        },
        { 
          type: "paragraph", 
          text: "All C++ variables must be identified with unique names." 
        },
        { 
          type: "paragraph", 
          text: "These unique names are called identifiers." 
        },
        { 
          type: "paragraph", 
          text: "Identifiers can be short names (like x and y) or more descriptive names (age, sum, totalVolume)." 
        },
        { 
          type: "note", 
          text: "Note: It is recommended to use descriptive names in order to create understandable and maintainable code:" 
        },
        {
          type: "code",
          filename: "identifiers.cpp",
          code: `// Good\nint minutesPerHour = 60;\n\n// OK, but not so easy to understand what m actually is\nint m = 60;`
        }
      ]
    },
    {
      id: "cpp-constants",
      title: "Constants",
      category: "C++ Variables",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Constants" 
        },
        { 
          type: "paragraph", 
          text: "When you do not want others (or yourself) to change existing variable values, use the const keyword (this will declare the variable as \"constant\", which means unchangeable and read-only):" 
        },
        {
          type: "code",
          filename: "const_error.cpp",
          code: `const int myNum = 15;  // myNum will always be 15\nmyNum = 10;  // error: assignment of read-only variable 'myNum'`
        },
        { 
          type: "paragraph", 
          text: "You should always declare the variable as constant when you have values that are unlikely to change:" 
        },
        {
          type: "code",
          filename: "const_minutes.cpp",
          code: `const int minutesPerHour = 60;`
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Notes On Constants" 
        },
        { 
          type: "paragraph", 
          text: "When you declare a constant variable, it must be assigned with a value:" 
        },
        { 
          type: "paragraph", 
          text: "Like this:" 
        },
        {
          type: "code",
          filename: "const_correct.cpp",
          code: `const int minutesPerHour = 60;`
        },
        { 
          type: "paragraph", 
          text: "This however, will not work:" 
        },
        {
          type: "code",
          filename: "const_incorrect.cpp",
          code: `const int minutesPerHour;\nminutesPerHour = 60; // error`
        }
      ]
    }
  ]
};
