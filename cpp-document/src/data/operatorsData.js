export const operatorsData = {
  id: "cpp-operators-section",
  title: "C++ Operators",
  subsections: [
    {
      id: "cpp-operators",
      title: "C++ Operators",
      category: "C++ Operators",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Operators" 
        },
        { 
          type: "paragraph", 
          text: "Operators are used to perform operations on variables and values." 
        },
        { 
          type: "paragraph", 
          text: "In the example below, we use the + operator to add together two values:" 
        },
        {
          type: "code",
          filename: "operator_addition.cpp",
          code: `int x = 100 + 50;`
        },
        { 
          type: "paragraph", 
          text: "Although the + operator is often used to add together two values, like in the example above, it can also be used to add together a variable and a value, or a variable and another variable:" 
        },
        {
          type: "code",
          filename: "operator_sum.cpp",
          code: `int sum1 = 100 + 50;        // 150 (100 + 50)\nint sum2 = sum1 + 250;      // 400 (150 + 250)\nint sum3 = sum2 + sum2;     // 800 (400 + 400)`
        }
      ]
    },
    {
      id: "cpp-arithmetic-operators",
      title: "Arithmetic Operators",
      category: "C++ Operators",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Arithmetic Operators" 
        },
        { 
          type: "paragraph", 
          text: "Arithmetic operators are used to perform common mathematical operations." 
        },
        {
          type: "table",
          headers: ["Operator", "Name", "Description", "Example"],
          rows: [
            ["+", "Addition", "Adds together two values", "x + y"],
            ["-", "Subtraction", "Subtracts one value from another", "x - y"],
            ["*", "Multiplication", "Multiplies two values", "x * y"],
            ["/", "Division", "Divides one value by another", "x / y"],
            ["%", "Modulus", "Returns the division remainder", "x % y"],
            ["++", "Increment", "Increases the value of a variable by 1", "++x"],
            ["--", "Decrement", "Decreases the value of a variable by 1", "--x"]
          ]
        },
        { 
          type: "paragraph", 
          text: "Here is an example using different arithmetic operators in one example:" 
        },
        {
          type: "code",
          filename: "arithmetic_operators.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int x = 10;\n  int y = 3;\n\n  cout << (x + y) << "\\n"; // 13\n  cout << (x - y) << "\\n"; // 7\n  cout << (x * y) << "\\n"; // 30\n  cout << (x / y) << "\\n"; // 3 (integer division)\n  cout << (x % y) << "\\n"; // 1\n\n  int z = 5;\n  ++z;\n  cout << z << "\\n"; // 6\n  --z;\n  cout << z << "\\n"; // 5\n  return 0;\n}`,
          result: "13\n7\n30\n3\n1\n6\n5"
        },
        {
          type: "note",
          text: "Note: When dividing two integers in C++, the result will also be an integer. For example, 10 / 3 gives 3. If you want a decimal result, use float or double values, like 10.0 / 3."
        },
        {
          type: "code",
          filename: "division_types.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int x = 10;\n  int y = 3;\n  cout << (x / y) << "\\n";   // Integer division, result is 3\n\n  double a = 10.0;\n  double b = 3.0;\n  cout << (a / b) << "\\n";   // Decimal division, result is 3.33333...\n  return 0;\n}`,
          result: "3\n3.33333"
        }
      ]
    },
    {
      id: "cpp-assignment-operators",
      title: "Assignment Operators",
      category: "C++ Operators",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Assignment Operators" 
        },
        { 
          type: "paragraph", 
          text: "Assignment operators are used to assign values to variables." 
        },
        { 
          type: "paragraph", 
          text: "In the example below, we use the assignment operator (=) to assign the value 10 to a variable called x:" 
        },
        {
          type: "code",
          filename: "assignment.cpp",
          code: `int x = 10;`
        },
        { 
          type: "paragraph", 
          text: "The addition compound assignment operator (+=) adds a value to a variable:" 
        },
        {
          type: "code",
          filename: "compound_assignment.cpp",
          code: `int x = 10;\nx += 5; // same as x = x + 5`
        },
        { 
          type: "paragraph", 
          text: "A list of all assignment operators:" 
        },
        {
          type: "table",
          headers: ["Operator", "Example", "Same As"],
          rows: [
            ["=", "x = 5", "x = 5"],
            ["+=", "x += 3", "x = x + 3"],
            ["-=", "x -= 3", "x = x - 3"],
            ["*=", "x *= 3", "x = x * 3"],
            ["/=", "x /= 3", "x = x / 3"],
            ["%=", "x %= 3", "x = x % 3"],
            ["&=", "x &= 3", "x = x & 3"],
            ["|=", "x |= 3", "x = x | 3"],
            ["^=", "x ^= 3", "x = x ^ 3"],
            [">>=", "x >>= 3", "x = x >> 3"],
            ["<<=", "x <<= 3", "x = x << 3"]
          ]
        }
      ]
    },
    {
      id: "cpp-comparison-operators",
      title: "Comparison Operators",
      category: "C++ Operators",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Comparison Operators" 
        },
        { 
          type: "paragraph", 
          text: "Comparison operators are used to compare two values (or variables). This is important in programming, because it helps us to find answers and make decisions." 
        },
        { 
          type: "paragraph", 
          text: "The return value of a comparison is either 1 or 0, which means true (1) or false (0). These values are known as Boolean values, and you will learn more about them in the Booleans and If..Else chapter." 
        },
        { 
          type: "paragraph", 
          text: "In the following example, we use the greater than operator (>) to find out if 5 is greater than 3:" 
        },
        {
          type: "code",
          filename: "comparison_example.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int x = 5;\n  int y = 3;\n  cout << (x > y); // returns 1 (true) because 5 is greater than 3\n  return 0;\n}`,
          result: "1"
        },
        { 
          type: "paragraph", 
          text: "A list of all comparison operators:" 
        },
        {
          type: "table",
          headers: ["Operator", "Name", "Example"],
          rows: [
            ["==", "Equal to", "x == y"],
            ["!=", "Not equal", "x != y"],
            [">", "Greater than", "x > y"],
            ["<", "Less than", "x < y"],
            [">=", "Greater than or equal to", "x >= y"],
            ["<=", "Less than or equal to", "x <= y"]
          ]
        }
      ]
    },
    {
      id: "cpp-logical-operators",
      title: "Logical Operators",
      category: "C++ Operators",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Logical Operators" 
        },
        { 
          type: "paragraph", 
          text: "As with comparison operators, you can also test for true (1) or false (0) values with logical operators." 
        },
        { 
          type: "paragraph", 
          text: "Logical operators are used to determine the logic between variables or values:" 
        },
        {
          type: "table",
          headers: ["Operator", "Name", "Description", "Example"],
          rows: [
            ["&&", "Logical and", "Returns true if both statements are true", "x < 5 && x < 10"],
            ["||", "Logical or", "Returns true if one of the statements is true", "x < 5 || x < 4"],
            ["!", "Logical not", "Reverse the result, returns false if the result is true", "!(x < 5 && x < 10)"]
          ]
        }
      ]
    },
    {
      id: "cpp-operator-precedence",
      title: "Operator Precedence",
      category: "C++ Operators",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Operator Precedence" 
        },
        { 
          type: "paragraph", 
          text: "When a calculation contains more than one operator, C++ follows order of operations rules to decide which part to calculate first." 
        },
        { 
          type: "paragraph", 
          text: "For example, multiplication happens before addition:" 
        },
        {
          type: "code",
          filename: "precedence.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int result1 = 2 + 3 * 4;     // 2 + 12 = 14\n  int result2 = (2 + 3) * 4;   // 5 * 4 = 20\n  cout << result1 << "\\n";\n  cout << result2 << "\\n";\n  return 0;\n}`,
          result: "14\n20"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Why Does This Happen?" 
        },
        { 
          type: "paragraph", 
          text: "In 2 + 3 * 4, the multiplication is done first, so the answer is 14." 
        },
        { 
          type: "paragraph", 
          text: "If you want the addition to happen first, you must use parentheses: (2 + 3) * 4, which gives 20." 
        },
        {
          type: "note",
          text: "Tip: Always use parentheses ( ) if you want to make sure the calculation is done in the order you expect. It also makes your code easier to read."
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Order of Operations" 
        },
        {
          type: "list",
          items: [
            "() - Parentheses",
            "*, /, % - Multiplication, Division, Modulus",
            "+, - - Addition, Subtraction",
            ">, <, >=, <= - Comparison",
            "==, != - Equality",
            "&& - Logical AND",
            "|| - Logical OR",
            "= - Assignment"
          ]
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Another Example" 
        },
        { 
          type: "paragraph", 
          text: "Subtraction and addition are done from left to right, unless you add parentheses:" 
        },
        {
          type: "code",
          filename: "precedence_left_right.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int result1 = 10 - 2 + 5;    // (10 - 2) + 5 = 13\n  int result2 = 10 - (2 + 5);  // 10 - 7 = 3\n  cout << result1 << "\\n";\n  cout << result2 << "\\n";\n  return 0;\n}`,
          result: "13\n3"
        }
      ]
    }
  ]
};
