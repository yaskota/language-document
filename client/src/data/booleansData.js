export const booleansData = {
  id: "cpp-booleans-section",
  title: "C++ Booleans",
  subsections: [
    {
      id: "cpp-booleans",
      title: "C++ Booleans",
      category: "C++ Booleans",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Booleans" 
        },
        { 
          type: "paragraph", 
          text: "Very often, in programming, you will need a data type that can only have one of two values, like:" 
        },
        {
          type: "list",
          items: [
            "YES / NO",
            "ON / OFF",
            "TRUE / FALSE"
          ]
        },
        { 
          type: "paragraph", 
          text: "For this, C++ has a bool data type, which can take the values true (1) or false (0)." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Boolean Values" 
        },
        { 
          type: "paragraph", 
          text: "A boolean variable is declared with the bool keyword and can take the values true or false:" 
        },
        {
          type: "code",
          filename: "boolean_values.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  bool isCodingFun = true;\n  bool isFishTasty = false;\n  cout << isCodingFun << "\\n";  // Outputs 1 (true)\n  cout << isFishTasty << "\\n"; // Outputs 0 (false)\n  return 0;\n}`,
          result: "1\n0"
        },
        { 
          type: "paragraph", 
          text: "From the example above, you can read that a true value returns 1, and false returns 0." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Printing true/false With boolalpha" 
        },
        { 
          type: "paragraph", 
          text: "If you prefer to print true and false as words instead of 1 and 0, you can use the boolalpha manipulator:" 
        },
        {
          type: "code",
          filename: "boolalpha.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  bool isCodingFun = true;\n  bool isFishTasty = false;\n  cout << boolalpha; // enable printing "true"/"false"\n  cout << isCodingFun << "\\n";   // Outputs true\n  cout << isFishTasty << "\\n";  // Outputs false\n  return 0;\n}`,
          result: "true\nfalse"
        }
      ]
    },
    {
      id: "cpp-boolean-expressions",
      title: "Boolean Expressions",
      category: "C++ Booleans",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Boolean Expressions" 
        },
        { 
          type: "paragraph", 
          text: "A Boolean expression is a piece of code that compares values or variables and returns a boolean value: 1 (true) or 0 (false)." 
        },
        { 
          type: "paragraph", 
          text: "Boolean expressions are the foundation of decision making in programming - they let your program decide what to do based on whether something is true or false." 
        },
        { 
          type: "paragraph", 
          text: "You can use a comparison operator, such as the greater than (>) operator, to find out if an expression (or variable) is true or false:" 
        },
        {
          type: "code",
          filename: "compare_vars.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int x = 10;\n  int y = 9;\n  cout << (x > y); // returns 1 (true), because 10 is higher than 9\n  return 0;\n}`,
          result: "1"
        },
        { 
          type: "paragraph", 
          text: "Or even easier:" 
        },
        {
          type: "code",
          filename: "compare_literals.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << (10 > 9); // returns 1 (true), because 10 is higher than 9\n  return 0;\n}`,
          result: "1"
        },
        { 
          type: "paragraph", 
          text: "In the examples below, we use the equal to (==) operator to evaluate an expression:" 
        },
        {
          type: "code",
          filename: "compare_equality_var.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int x = 10;\n  cout << (x == 10);  // returns 1 (true), because the value of x is equal to 10\n  return 0;\n}`,
          result: "1"
        },
        {
          type: "code",
          filename: "compare_equality_lit.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << (10 == 15);  // returns 0 (false), because 10 is not equal to 15\n  return 0;\n}`,
          result: "0"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Store the Result in a Boolean Variable" 
        },
        { 
          type: "paragraph", 
          text: "You can also store the result of a comparison in a bool variable:" 
        },
        { 
          type: "paragraph", 
          text: "Store the result of x > y in a boolean variable, and print it:" 
        },
        {
          type: "code",
          filename: "store_comparison.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int x = 10;\n  int y = 9;\n  bool isGreater = x > y;\n  cout << isGreater; // returns 1 (true)\n  return 0;\n}`,
          result: "1"
        }
      ]
    }
  ]
};
