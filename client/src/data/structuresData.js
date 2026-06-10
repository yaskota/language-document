export const structuresData = {
  id: "cpp-structures-section",
  title: "C++ Structures",
  subsections: [
    {
      id: "cpp-structures-intro",
      title: "C++ Structures",
      category: "C++ Structures",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Structures" 
        },
        { 
          type: "paragraph", 
          text: "Structures (also called structs) are a way to group several related variables into one place." 
        },
        { 
          type: "paragraph", 
          text: "Each variable in the structure is known as a member of the structure." 
        },
        { 
          type: "paragraph", 
          text: "Unlike an array, a structure can contain many different data types: int, string, bool, etc." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Create a Structure" 
        },
        { 
          type: "paragraph", 
          text: "To create a structure, use the struct keyword and declare each of its members inside curly braces." 
        },
        { 
          type: "paragraph", 
          text: "After the declaration, specify the name of the structure variable (myStructure in the example below):" 
        },
        {
          type: "code",
          filename: "struct_declaration.cpp",
          code: `struct {\n  int myNum;         // Member (int variable)\n  string myString;   // Member (string variable)\n} myStructure;       // Structure variable`
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Access Structure Members" 
        },
        { 
          type: "paragraph", 
          text: "To access members of a structure, use the dot syntax (.):" 
        },
        { 
          type: "paragraph", 
          text: "Assign data to members of a structure and print it:" 
        },
        {
          type: "code",
          filename: "struct_access.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  // Create a structure variable called myStructure\n  struct {\n    int myNum;\n    string myString;\n  } myStructure;\n\n  // Assign values to members of myStructure\n  myStructure.myNum = 1;\n  myStructure.myString = "Hello World!";\n\n  // Print members of myStructure\n  cout << myStructure.myNum << "\\n";\n  cout << myStructure.myString << "\\n";\n  return 0;\n}`,
          result: "1\nHello World!"
        }
      ]
    },
    {
      id: "cpp-structures-multiple",
      title: "Multiple Struct Variables",
      category: "C++ Structures",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "One Structure in Multiple Variables" 
        },
        { 
          type: "paragraph", 
          text: "You can use a comma (,) to use one structure in many variables:" 
        },
        {
          type: "code",
          filename: "multiple_structs.cpp",
          code: `struct {\n  int myNum;\n  string myString;\n} myStruct1, myStruct2, myStruct3; // Multiple structure variables separated with commas`
        },
        { 
          type: "paragraph", 
          text: "This example shows how to use a structure in two different variables:" 
        },
        {
          type: "code",
          filename: "struct_cars.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  // Use one structure to represent two cars\n  struct {\n    string brand;\n    string model;\n    int year;\n  } myCar1, myCar2;\n\n  // Put data into the first structure\n  myCar1.brand = "BMW";\n  myCar1.model = "X5";\n  myCar1.year = 1999;\n\n  // Put data into the second structure\n  myCar2.brand = "Ford";\n  myCar2.model = "Mustang";\n  myCar2.year = 1969;\n\n  // Print the structure members\n  cout << myCar1.brand << " " << myCar1.model << " " << myCar1.year << "\\n";\n  cout << myCar2.brand << " " << myCar2.model << " " << myCar2.year << "\\n";\n  return 0;\n}`,
          result: "BMW X5 1999\nFord Mustang 1969"
        }
      ]
    }
  ]
};
