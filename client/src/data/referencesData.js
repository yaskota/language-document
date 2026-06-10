export const referencesData = {
  id: "cpp-references-section",
  title: "C++ References",
  subsections: [
    {
      id: "cpp-references-intro",
      title: "C++ References",
      category: "C++ References",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Creating References" 
        },
        { 
          type: "paragraph", 
          text: "A reference variable is an alias for an existing variable. It is created using the & operator:" 
        },
        {
          type: "code",
          filename: "reference_syntax.cpp",
          code: `string food = "Pizza";  // food variable\nstring &meal = food;    // reference to food`
        },
        { 
          type: "paragraph", 
          text: "Now, you can use either food or meal to refer to the same value:" 
        },
        {
          type: "code",
          filename: "reference_example.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string food = "Pizza";\n  string &meal = food;\n\n  cout << food << "\\n";  // Outputs Pizza\n  cout << meal << "\\n";  // Outputs Pizza\n  return 0;\n}`,
          result: "Pizza\nPizza"
        },
        { 
          type: "note", 
          text: "Note: Both food and meal refer to the same memory location. Changing one affects the other." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Updating Through References" 
        },
        { 
          type: "paragraph", 
          text: "If you change the value of a reference variable, the original variable will also change (and vice versa), because they both refer to the same memory location:" 
        },
        {
          type: "code",
          filename: "reference_update.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string food = "Pizza"; // food variable\n  string &meal = food;   // reference to food\n\n  meal = "Burger"; // changes both meal and food\n\n  cout << food << "\\n"; // Outputs Burger\n  cout << meal << "\\n"; // Outputs Burger\n  return 0;\n}`,
          result: "Burger\nBurger"
        }
      ]
    },
    {
      id: "cpp-references-address",
      title: "Memory Address",
      category: "C++ References",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Memory Address" 
        },
        { 
          type: "paragraph", 
          text: "In the example from the previous page, the & operator was used to create a reference variable. But it can also be used to get the memory address of a variable; which is the location of where the variable is stored on the computer." 
        },
        { 
          type: "paragraph", 
          text: "When a variable is created in C++, a memory address is assigned to the variable. And when we assign a value to the variable, it is stored in this memory address." 
        },
        { 
          type: "paragraph", 
          text: "To access it, use the & operator, and the result will represent where the variable is stored:" 
        },
        {
          type: "code",
          filename: "memory_address.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string food = "Pizza";\n  cout << &food << "\\n"; // Outputs hex address (e.g. 0x6dfed4)\n  return 0;\n}`,
          result: "0x6dfed4"
        }
      ]
    }
  ]
};
