export const switchData = {
  id: "cpp-switch-section",
  title: "C++ Switch",
  subsections: [
    {
      id: "cpp-switch",
      title: "C++ Switch",
      category: "C++ Switch",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Switch Statements" 
        },
        { 
          type: "paragraph", 
          text: "Use the switch statement to select one of many code blocks to be executed." 
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Syntax" 
        },
        {
          type: "code",
          filename: "Syntax",
          code: `switch(expression) {\n  case x:\n    // code block\n    break;\n  case y:\n    // code block\n    break;\n  default:\n    // code block\n}`
        },
        { 
          type: "paragraph", 
          text: "This is how it works:" 
        },
        {
          type: "list",
          items: [
            "The switch expression is evaluated once",
            "The value of the expression is compared with the values of each case",
            "If there is a match, the associated block of code is executed",
            "The break and default keywords are optional, and will be described later in this chapter"
          ]
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Example" 
        },
        { 
          type: "paragraph", 
          text: "The example below uses the weekday number to calculate the weekday name:" 
        },
        {
          type: "code",
          filename: "switch_example.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int day = 4;\n  switch (day) {\n    case 1:\n      cout << "Monday";\n      break;\n    case 2:\n      cout << "Tuesday";\n      break;\n    case 3:\n      cout << "Wednesday";\n      break;\n    case 4:\n      cout << "Thursday";\n      break;\n    case 5:\n      cout << "Friday";\n      break;\n    case 6:\n      cout << "Saturday";\n      break;\n    case 7:\n      cout << "Sunday";\n      break;\n  }\n  return 0;\n}`,
          result: "Thursday"
        }
      ]
    }
  ]
};
