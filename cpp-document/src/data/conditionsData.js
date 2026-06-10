export const conditionsData = {
  id: "cpp-conditions-section",
  title: "C++ Conditions",
  subsections: [
    {
      id: "cpp-if-else",
      title: "C++ If...Else",
      category: "C++ Conditions",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Conditions and If Statements" 
        },
        { 
          type: "paragraph", 
          text: "You already know that C++ supports familiar comparison conditions from mathematics, such as:" 
        },
        {
          type: "list",
          items: [
            "Less than: a < b",
            "Less than or equal to: a <= b",
            "Greater than: a > b",
            "Greater than or equal to: a >= b",
            "Equal to: a == b",
            "Not equal to: a != b"
          ]
        },
        { 
          type: "paragraph", 
          text: "These conditions can be used to perform different actions depending on whether something is true or false." 
        },
        { 
          type: "paragraph", 
          text: "C++ has the following conditional statements:" 
        },
        {
          type: "list",
          items: [
            "Use if to specify a block of code to be executed, if a condition is true",
            "Use else to specify a block of code to be executed, if the same condition is false",
            "Use else if to specify a new condition to test, if the first condition is false",
            "Use switch to specify many alternative blocks of code to be executed"
          ]
        },
        { 
          type: "heading", 
          level: 2, 
          text: "The if Statement" 
        },
        { 
          type: "paragraph", 
          text: "Use the if statement to specify a block of C++ code to be executed if a condition is true." 
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Syntax" 
        },
        {
          type: "code",
          filename: "Syntax",
          code: `if (condition) {\n  // block of code to be executed if the condition is true\n}`
        },
        { 
          type: "note", 
          text: "Note that if is written in lowercase letters. Uppercase letters (If or IF) will generate an error." 
        },
        { 
          type: "paragraph", 
          text: "In the example below, we test two values to find out if 20 is greater than 18. If the condition is true, we print a message:" 
        },
        {
          type: "code",
          filename: "if_example.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  if (20 > 18) {\n    cout << "20 is greater than 18";\n  }\n  return 0;\n}`,
          result: "20 is greater than 18"
        },
        { 
          type: "paragraph", 
          text: "We can also use variables in conditions:" 
        },
        {
          type: "code",
          filename: "if_vars.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int x = 20;\n  int y = 18;\n  if (x > y) {\n    cout << "x is greater than y";\n  }\n  return 0;\n}`,
          result: "x is greater than y"
        }
      ]
    },
    {
      id: "cpp-else",
      title: "The else Statement",
      category: "C++ Conditions",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "The else Statement" 
        },
        { 
          type: "paragraph", 
          text: "Use the else statement to specify a block of code to be executed if the condition is false." 
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Syntax" 
        },
        {
          type: "code",
          filename: "Syntax",
          code: `if (condition) {\n  // block of code to be executed if the condition is true\n} else {\n  // block of code to be executed if the condition is false\n}`
        },
        { 
          type: "paragraph", 
          text: "In the example below, the program checks the value of time. If it is less than 18, it prints \"Good day\". Otherwise, it prints \"Good evening\":" 
        },
        {
          type: "code",
          filename: "else_example.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int time = 20;\n  if (time < 18) {\n    cout << "Good day.";\n  } else {\n    cout << "Good evening.";\n  }\n  return 0;\n}`,
          result: "Good evening."
        }
      ]
    },
    {
      id: "cpp-else-if",
      title: "The else if Statement",
      category: "C++ Conditions",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "The else if Statement" 
        },
        { 
          type: "paragraph", 
          text: "Use the else if statement to specify a new condition to test if the first condition is false." 
        },
        { 
          type: "paragraph", 
          text: "You can use else if to check multiple conditions, one after another." 
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Syntax" 
        },
        {
          type: "code",
          filename: "Syntax",
          code: `if (condition1) {\n  // block of code to be executed if condition1 is true\n} else if (condition2) {\n  // block of code to be executed if condition1 is false and condition2 is true\n} else {\n  // block of code to be executed if both conditions are false\n}`
        },
        { 
          type: "paragraph", 
          text: "The conditions are checked from top to bottom. As soon as one condition is true, its block of code is executed, and the rest are skipped." 
        },
        { 
          type: "paragraph", 
          text: "In the example below, we decide which message to print based on the value of time:" 
        },
        {
          type: "code",
          filename: "elseif_example.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int time = 16;\n  if (time < 12) {\n    cout << "Good morning.";\n  } else if (time < 18) {\n    cout << "Good day.";\n  } else {\n    cout << "Good evening.";\n  }\n  return 0;\n}`,
          result: "Good day."
        }
      ]
    },
    {
      id: "cpp-ternary-operator",
      title: "Short Hand If...Else (Ternary)",
      category: "C++ Conditions",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Short Hand If...Else (Ternary Operator)" 
        },
        { 
          type: "paragraph", 
          text: "There is also a short-hand if...else, known as the ternary operator because it uses three operands." 
        },
        { 
          type: "paragraph", 
          text: "The ternary operator returns a value based on a condition: if the condition is true, it returns the first value; otherwise, it returns the second value." 
        },
        { 
          type: "paragraph", 
          text: "It can be used to replace multiple lines of code with a single line, and is often used to replace simple if...else statements:" 
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Syntax" 
        },
        {
          type: "code",
          filename: "Syntax",
          code: `variable = (condition) ? expressionTrue : expressionFalse;`
        },
        { 
          type: "paragraph", 
          text: "Instead of writing standard if...else blocks, you can simply write:" 
        },
        {
          type: "code",
          filename: "ternary_assignment.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  int time = 20;\n  string result = (time < 18) ? "Good day." : "Good evening.";\n  cout << result;\n  return 0;\n}`,
          result: "Good evening."
        },
        { 
          type: "paragraph", 
          text: "You can also use the ternary operator directly inside the cout statement:" 
        },
        {
          type: "code",
          filename: "ternary_inline.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int time = 20;\n  cout << ((time < 18) ? "Good day." : "Good evening.");\n  return 0;\n}`,
          result: "Good evening."
        }
      ]
    },
    {
      id: "cpp-nested-if",
      title: "Nested If",
      category: "C++ Conditions",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Nested If" 
        },
        { 
          type: "paragraph", 
          text: "You can also place an if statement inside another if. This is called a nested if statement." 
        },
        { 
          type: "paragraph", 
          text: "A nested if lets you check for a condition only if another condition is already true." 
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Syntax" 
        },
        {
          type: "code",
          filename: "Syntax",
          code: `if (condition1) {\n  // code to run if condition1 is true\n  if (condition2) {\n    // code to run if both condition1 and condition2 are true\n  }\n}`
        },
        { 
          type: "paragraph", 
          text: "In this example, we first check if x is greater than 10. If it is, we then check if y is greater than 20:" 
        },
        {
          type: "code",
          filename: "nested_if.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int x = 15;\n  int y = 25;\n  if (x > 10) {\n    cout << "x is greater than 10\\n";\n    // Nested if\n    if (y > 20) {\n      cout << "y is also greater than 20\\n";\n    }\n  }\n  return 0;\n}`,
          result: "x is greater than 10\ny is also greater than 20"
        }
      ]
    },
    {
      id: "cpp-conditions-logical",
      title: "Logical Operators in Conditions",
      category: "C++ Conditions",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Logical Operators in Conditions" 
        },
        { 
          type: "paragraph", 
          text: "You can combine or reverse conditions using logical operators. These work together with if, else, and else if to build more complex decisions." 
        },
        {
          type: "list",
          items: [
            "&& (AND) - all conditions must be true",
            "|| (OR) - at least one condition must be true",
            "! (NOT) - reverses a condition (true → false, false → true)"
          ]
        },
        { 
          type: "heading", 
          level: 2, 
          text: "AND (&&)" 
        },
        { 
          type: "paragraph", 
          text: "Use AND (&&) when both conditions must be true:" 
        },
        {
          type: "code",
          filename: "condition_and.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int a = 200;\n  int b = 33;\n  int c = 500;\n  if (a > b && c > a) {\n    cout << "Both conditions are true";\n  }\n  return 0;\n}`,
          result: "Both conditions are true"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "OR (||)" 
        },
        { 
          type: "paragraph", 
          text: "Use OR (||) when at least one of the conditions can be true:" 
        },
        {
          type: "code",
          filename: "condition_or.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int a = 200;\n  int b = 33;\n  int c = 500;\n  if (a > b || a > c) {\n    cout << "At least one condition is true";\n  }\n  return 0;\n}`,
          result: "At least one condition is true"
        }
      ]
    }
  ]
};
