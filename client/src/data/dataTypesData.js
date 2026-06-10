export const dataTypesData = {
  id: "cpp-data-types-section",
  title: "C++ Data Types",
  subsections: [
    {
      id: "cpp-data-types",
      title: "C++ Data Types",
      category: "C++ Data Types",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Data Types" 
        },
        { 
          type: "paragraph", 
          text: "As explained in the Variables chapter, a variable in C++ must be a specified data type:" 
        },
        {
          type: "code",
          filename: "data_types.cpp",
          code: `int myNum = 5;               // Integer (whole number)\nfloat myFloatNum = 5.99;     // Floating point number\ndouble myDoubleNum = 9.98;   // Floating point number\nchar myLetter = 'D';         // Character\nbool myBoolean = true;       // Boolean\nstring myText = "Hello";     // String`
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Basic Data Types" 
        },
        { 
          type: "paragraph", 
          text: "The data type specifies the size and type of information the variable will store:" 
        },
        {
          type: "table",
          headers: ["Data Type", "Size", "Description"],
          rows: [
            ["bool", "1 byte", "Stores true or false values"],
            ["char", "1 byte", "Stores a single character/letter/number, or ASCII values"],
            ["int", "2 or 4 bytes", "Stores whole numbers, without decimals"],
            ["float", "4 bytes", "Stores fractional numbers, containing one or more decimals. Sufficient for storing 6-7 decimal digits"],
            ["double", "8 bytes", "Stores fractional numbers, containing one or more decimals. Sufficient for storing 15 decimal digits"]
          ]
        }
      ]
    },
    {
      id: "cpp-numeric-types",
      title: "Numeric Types",
      category: "C++ Data Types",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Numeric Types" 
        },
        { 
          type: "paragraph", 
          text: "Use int when you need to store a whole number without decimals, like 35 or 1000, and float or double when you need a floating point number (with decimals), like 9.99 or 3.14515." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "int" 
        },
        {
          type: "code",
          filename: "type_int.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int myNum = 1000;\n  cout << myNum;\n  return 0;\n}`,
          result: "1000"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "float" 
        },
        {
          type: "code",
          filename: "type_float.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  float myNum = 5.75;\n  cout << myNum;\n  return 0;\n}`,
          result: "5.75"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "double" 
        },
        {
          type: "code",
          filename: "type_double.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  double myNum = 19.99;\n  cout << myNum;\n  return 0;\n}`,
          result: "19.99"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "float vs. double" 
        },
        { 
          type: "paragraph", 
          text: "The precision of a floating point value indicates how many digits the value can have after the decimal point. The precision of float is only six or seven decimal digits, while double variables have a precision of about 15 digits. Therefore it is safer to use double for most calculations." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Scientific Numbers" 
        },
        { 
          type: "paragraph", 
          text: "A floating point number can also be a scientific number with an \"e\" to indicate the power of 10:" 
        },
        {
          type: "code",
          filename: "scientific.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  float f1 = 35e3;\n  double d1 = 12E4;\n  cout << f1 << "\\n";\n  cout << d1;\n  return 0;\n}`,
          result: "35000\n120000"
        }
      ]
    },
    {
      id: "cpp-boolean-types",
      title: "Boolean Types",
      category: "C++ Data Types",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Boolean Types" 
        },
        { 
          type: "paragraph", 
          text: "A boolean data type is declared with the bool keyword and can only take the values true or false." 
        },
        { 
          type: "paragraph", 
          text: "When the value is returned, true = 1 and false = 0." 
        },
        {
          type: "code",
          filename: "booleans.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  bool isCodingFun = true;\n  bool isFishTasty = false;\n  cout << isCodingFun << "\\n";  // Outputs 1 (true)\n  cout << isFishTasty;  // Outputs 0 (false)\n  return 0;\n}`,
          result: "1\n0"
        }
      ]
    },
    {
      id: "cpp-character-types",
      title: "Character Types",
      category: "C++ Data Types",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Character Types" 
        },
        { 
          type: "paragraph", 
          text: "The char data type is used to store a single character. The character must be surrounded by single quotes, like 'A' or 'c':" 
        },
        {
          type: "code",
          filename: "chars.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  char myGrade = 'B';\n  cout << myGrade;\n  return 0;\n}`,
          result: "B"
        },
        { 
          type: "paragraph", 
          text: "Alternatively, if you are familiar with ASCII, you can use ASCII values to display certain characters:" 
        },
        {
          type: "code",
          filename: "ascii_chars.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  char a = 65, b = 66, c = 67;\n  cout << a;\n  cout << b;\n  cout << c;\n  return 0;\n}`,
          result: "ABC"
        }
      ]
    },
    {
      id: "cpp-string-types",
      title: "String Types",
      category: "C++ Data Types",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "String Types" 
        },
        { 
          type: "paragraph", 
          text: "The string type is used to store a sequence of characters (text). This is not a built-in type, but it behaves like one in its most basic usage. String values must be surrounded by double quotes:" 
        },
        {
          type: "code",
          filename: "strings.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string greeting = "Hello";\n  cout << greeting;\n  return 0;\n}`,
          result: "Hello"
        },
        { 
          type: "paragraph", 
          text: "To use strings, you must include an additional header file in the source code, the <string> library:" 
        },
        {
          type: "code",
          filename: "string_header.cpp",
          code: `// Include the string library\n#include <string>\n\n// Create a string variable\nstring greeting = "Hello";\n\n// Output string value\ncout << greeting;`
        }
      ]
    },
    {
      id: "cpp-auto-keyword",
      title: "The auto Keyword",
      category: "C++ Data Types",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "The auto Keyword" 
        },
        { 
          type: "paragraph", 
          text: "The auto keyword automatically detects the type of a variable based on the value you assign to it." 
        },
        { 
          type: "paragraph", 
          text: "It helps you write cleaner code and avoid repeating types, especially for long or complex types." 
        },
        { 
          type: "paragraph", 
          text: "For example: Instead of writing int x = 5;, you can write:" 
        },
        {
          type: "code",
          filename: "auto_syntax.cpp",
          code: `auto x = 5; // x is automatically treated as int`
        },
        { 
          type: "paragraph", 
          text: "Starting in C++11, auto became a powerful way to let the compiler figure out the type based on the value you assign." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Example with Different Types" 
        },
        { 
          type: "paragraph", 
          text: "Here's an example showing how auto can be used to create variables of different types, based on the values you assign:" 
        },
        {
          type: "code",
          filename: "auto_example.cpp",
          code: `// Creating auto variables\nauto myNum = 5; // int\nauto myFloatNum = 5.99f; // float\nauto myDoubleNum = 9.98; // double\nauto myLetter = 'D'; // char\nauto myBoolean = true; // bool\nauto myString = string("Hello"); // std::string`
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Important Notes" 
        },
        {
          type: "list",
          items: [
            "auto only works when you assign a value at the same time (You can't declare auto x; without assigning a value)",
            "Once the type is chosen, it stays the same. See example below:"
          ]
        },
        {
          type: "code",
          filename: "auto_notes.cpp",
          code: `auto x = 5; // x is now an int\nx = 10;     // OK - still an int\nx = 9.99;   // Error - can't assign a double to an int`
        }
      ]
    }
  ]
};
