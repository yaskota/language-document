export const errorsData = {
  id: "cpp-errors-section",
  title: "C++ Errors/Exceptions",
  subsections: [
    {
      id: "cpp-errors-intro",
      title: "C++ Errors & Debugging",
      category: "C++ Errors",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Errors" 
        },
        { 
          type: "paragraph", 
          text: "Even experienced C++ developers make mistakes. The key is learning how to spot and fix them! These pages cover common errors and helpful debugging tips to help you understand what's going wrong and how to fix it." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Common Compile-Time Errors" 
        },
        { 
          type: "paragraph", 
          text: "Compile-time errors are mistakes that prevent your program from compiling." 
        },
        { 
          type: "paragraph", 
          text: "1) Missing semicolon:" 
        },
        {
          type: "code",
          filename: "missing_semicolon.cpp",
          code: `int x = 5\ncout << x;`
        },
        { 
          type: "paragraph", 
          text: "Result compiler warning:" 
        },
        {
          type: "code",
          filename: "compiler_output",
          code: "error: expected ',' or ';' before 'cout'"
        },
        { 
          type: "paragraph", 
          text: "2) Using undeclared variables:" 
        },
        {
          type: "code",
          filename: "undeclared_var.cpp",
          code: "cout << myVar;"
        },
        { 
          type: "paragraph", 
          text: "Result compiler warning:" 
        },
        {
          type: "code",
          filename: "compiler_output",
          code: "error: 'myVar' was not declared in this scope"
        },
        { 
          type: "paragraph", 
          text: "3) Mismatched types (e.g. trying to assign a string to an int):" 
        },
        {
          type: "code",
          filename: "mismatched_types.cpp",
          code: "int x = \"Hello\";"
        },
        { 
          type: "paragraph", 
          text: "Result compiler warning:" 
        },
        {
          type: "code",
          filename: "compiler_output",
          code: "error: invalid conversion from 'const char*' to 'int'"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Common Runtime Errors" 
        },
        { 
          type: "paragraph", 
          text: "Runtime errors occur when the program compiles but crashes or behaves unexpectedly during execution." 
        },
        { 
          type: "paragraph", 
          text: "1) Dividing by zero:" 
        },
        {
          type: "code",
          filename: "divide_zero.cpp",
          code: `int a = 10;\nint b = 0;\nint result = a / b;  // not possible\ncout << result;`
        },
        { 
          type: "paragraph", 
          text: "2) Accessing out-of-bounds array elements:" 
        },
        {
          type: "code",
          filename: "array_bounds.cpp",
          code: `int numbers[3] = {1, 2, 3};\ncout << numbers[8];  // element does not exist`
        },
        { 
          type: "paragraph", 
          text: "3) Using deleted memory (dangling pointer):" 
        },
        {
          type: "code",
          filename: "dangling_pointer.cpp",
          code: `int* ptr = new int(10);\ndelete ptr;\ncout << *ptr;  // invalid dereference`
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Debugging" 
        },
        { 
          type: "paragraph", 
          text: "Debugging is the process of finding and fixing errors (bugs) in your program. Bugs are mistakes that make your program crash, behave incorrectly, or give the wrong output." 
        },
        { 
          type: "paragraph", 
          text: "Before you start debugging, make sure your code is clean and organized:" 
        },
        {
          type: "list",
          items: [
            "Use proper indentation to keep the structure clear.",
            "Give your variables clear, meaningful names that describe what they store."
          ]
        },
        { 
          type: "paragraph", 
          text: "Clean code is easier to read - and easier to debug!" 
        },
        { 
          type: "heading", 
          level: 3, 
          text: "1. Print Debugging" 
        },
        { 
          type: "paragraph", 
          text: "Use cout to print values at different points in your code to see what's going wrong:" 
        },
        {
          type: "code",
          filename: "print_debugging.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int x = 10;\n  int y = 0;\n  cout << "Before division\\n"; // Debug output\n  // int z = x / y; // Crashes the program!\n  cout << "After division\\n";  // Never runs if it crashes above\n  return 0;\n}`
        },
        { 
          type: "paragraph", 
          text: "If you don't see \"After division\", the program crashed at x / y." 
        },
        { 
          type: "heading", 
          level: 3, 
          text: "2. Check Variable Values" 
        },
        { 
          type: "paragraph", 
          text: "Print variables to see if they are what you expect:" 
        },
        {
          type: "code",
          filename: "check_variable.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int x = 10;\n  int y = 5;\n  int result = x - y;\n  cout << "Result: " << result << "\\n"; // Result: 5\n  // Expected 15? That means the logic is wrong: try using x + y instead.\n  return 0;\n}`,
          result: "Result: 5"
        },
        { 
          type: "heading", 
          level: 3, 
          text: "3. Use a Debugger Tool" 
        },
        { 
          type: "paragraph", 
          text: "IDEs like Visual Studio, Code::Blocks, and VS Code have debuggers that let you pause your program (breakpoints), step through code line by line, and watch variables to locate unexpected values." 
        }
      ]
    },
    {
      id: "cpp-exceptions",
      title: "Exception Handling",
      category: "C++ Errors",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Exception Handling (try and catch)" 
        },
        { 
          type: "paragraph", 
          text: "Different types of errors can occur while running a program - such as coding mistakes, invalid input, or unexpected situations. When an error occurs, C++ will normally stop and generate an error message. The technical term for this is: C++ will throw an exception (throw an error)." 
        },
        { 
          type: "paragraph", 
          text: "Exception handling lets you catch and handle errors during runtime - so your program doesn't crash." 
        },
        { 
          type: "paragraph", 
          text: "It uses three keywords:" 
        },
        {
          type: "list",
          items: [
            "try - defines the code block to test",
            "throw - triggers/throws an exception when an error is detected",
            "catch - defines the block of code to handle the thrown error"
          ]
        },
        {
          type: "code",
          filename: "basic_exception.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  try {\n    // Code that may throw an exception\n    throw 505;\n  }\n  catch (int errorCode) {\n    cout << "Error occurred: " << errorCode << "\\n";\n  }\n  return 0;\n}`,
          result: "Error occurred: 505"
        },
        { 
          type: "paragraph", 
          text: "Here, the program throws an exception with the value 505, which is caught and handled in the catch block." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Real-Life Example: Age Check" 
        },
        { 
          type: "paragraph", 
          text: "We can use exception handling to check if a user is old enough:" 
        },
        {
          type: "code",
          filename: "age_check.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  try {\n    int age = 15;\n    if (age >= 18) {\n      cout << "Access granted - you are old enough.\\n";\n    } else {\n      throw (age);\n    }\n  }\n  catch (int myNum) {\n    cout << "Access denied - You must be at least 18 years old.\\n";\n    cout << "Age is: " << myNum << "\\n";\n  }\n  return 0;\n}`,
          result: "Access denied - You must be at least 18 years old.\nAge is: 15"
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Example explained" 
        },
        {
          type: "list",
          items: [
            "We use the try block to test some code: If the age variable is less than 18, we will throw an exception, and handle it in our catch block.",
            "In the catch block, we catch the error and do something about it. The catch statement takes a parameter: in our example we use an int variable (myNum) to output the value of age."
          ]
        },
        { 
          type: "paragraph", 
          text: "If no error occurs (e.g. if age is 20 instead of 15, meaning it will be greater than 18), the catch block is skipped:" 
        },
        {
          type: "code",
          filename: "age_check_granted.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  try {\n    int age = 20;\n    if (age >= 18) {\n      cout << "Access granted - you are old enough.\\n";\n    } else {\n      throw (age);\n    }\n  }\n  catch (int myNum) {\n    cout << "Access denied - You must be at least 18 years old.\\n";\n    cout << "Age is: " << myNum << "\\n";\n  }\n  return 0;\n}`,
          result: "Access granted - you are old enough."
        },
        { 
          type: "paragraph", 
          text: "You can also use the throw keyword to output a reference number, like a custom error number/code for organizing purposes (505 in our example):" 
        },
        {
          type: "code",
          filename: "exception_error_code.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  try {\n    int age = 15;\n    if (age >= 18) {\n      cout << "Access granted - you are old enough.\\n";\n    } else {\n      throw 505;\n    }\n  }\n  catch (int myNum) {\n    cout << "Access denied - You must be at least 18 years old.\\n";\n    cout << "Error number: " << myNum << "\\n";\n  }\n  return 0;\n}`,
          result: "Access denied - You must be at least 18 years old.\nError number: 505"
        }
      ]
    }
  ]
};
