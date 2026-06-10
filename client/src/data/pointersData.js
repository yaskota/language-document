export const pointersData = {
  id: "cpp-pointers-section",
  title: "C++ Pointers",
  subsections: [
    {
      id: "cpp-pointers-intro",
      title: "C++ Pointers",
      category: "C++ Pointers",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Creating Pointers" 
        },
        { 
          type: "paragraph", 
          text: "You learned from the previous chapter that we can get the memory address of a variable by using the & operator:" 
        },
        {
          type: "code",
          filename: "memory_address_recall.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string food = "Pizza"; // A food variable of type string\n\n  cout << food << "\\n";  // Outputs the value of food (Pizza)\n  cout << &food << "\\n"; // Outputs the memory address of food (0x6dfed4)\n  return 0;\n}`,
          result: "Pizza\n0x6dfed4"
        },
        { 
          type: "paragraph", 
          text: "A pointer however, is a variable that stores the memory address as its value." 
        },
        { 
          type: "paragraph", 
          text: "A pointer variable points to a data type (like int or string) of the same type, and is created with the * operator. The address of the variable you're working with is assigned to the pointer:" 
        },
        {
          type: "code",
          filename: "pointers_creation.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string food = "Pizza";  // A food variable of type string\n  string* ptr = &food;    // A pointer variable, with the name ptr, that stores the address of food\n\n  // Output the value of food (Pizza)\n  cout << food << "\\n";\n\n  // Output the memory address of food (0x6dfed4)\n  cout << &food << "\\n";\n\n  // Output the memory address of food with the pointer (0x6dfed4)\n  cout << ptr << "\\n";\n  return 0;\n}`,
          result: "Pizza\n0x6dfed4\n0x6dfed4"
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Example explained" 
        },
        {
          type: "list",
          items: [
            "Create a pointer variable with the name ptr, that points to a string variable, by using the asterisk sign * (string* ptr). Note that the type of the pointer has to match the type of the variable you're working with.",
            "Use the & operator to store the memory address of the variable called food, and assign it to the pointer.",
            "Now, ptr holds the value of food's memory address."
          ]
        },
        { 
          type: "note", 
          text: "Tip: There are three ways to declare pointer variables, but the first way is preferred:\n\nstring* mystring; // Preferred\nstring *mystring;\nstring * mystring;" 
        }
      ]
    },
    {
      id: "cpp-pointers-dereference",
      title: "Dereferencing Pointers",
      category: "C++ Pointers",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Get Memory Address and Value" 
        },
        { 
          type: "paragraph", 
          text: "In the example from the previous page, we used the pointer variable to get the memory address of a variable (used together with the & reference operator). However, you can also use the pointer to get the value of the variable, by using the * operator (the dereference operator):" 
        },
        {
          type: "code",
          filename: "pointer_dereference.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string food = "Pizza";  // Variable declaration\n  string* ptr = &food;    // Pointer declaration\n\n  // Reference: Output the memory address of food with the pointer (0x6dfed4)\n  cout << ptr << "\\n";\n\n  // Dereference: Output the value of food with the pointer (Pizza)\n  cout << *ptr << "\\n";\n  return 0;\n}`,
          result: "0x6dfed4\nPizza"
        }
      ]
    },
    {
      id: "cpp-pointers-modify",
      title: "Modify Pointer Values",
      category: "C++ Pointers",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Modify the Pointer Value" 
        },
        { 
          type: "paragraph", 
          text: "You can also change the pointer's value. But note that this will also change the value of the original variable:" 
        },
        {
          type: "code",
          filename: "pointer_modify.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string food = "Pizza";\n  string* ptr = &food;\n\n  // Output the value of food (Pizza)\n  cout << food << "\\n";\n\n  // Output the memory address of food (0x6dfed4)\n  cout << &food << "\\n";\n\n  // Access the memory address of food and output its value (Pizza)\n  cout << *ptr << "\\n";\n\n  // Change the value of the pointer\n  *ptr = "Hamburger";\n\n  // Output the new value of the pointer (Hamburger)\n  cout << *ptr << "\\n";\n\n  // Output the new value of the food variable (Hamburger)\n  cout << food << "\\n";\n  return 0;\n}`,
          result: "Pizza\n0x6dfed4\nPizza\nHamburger\nHamburger"
        }
      ]
    }
  ]
};
