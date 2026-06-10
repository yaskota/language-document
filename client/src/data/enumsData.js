export const enumsData = {
  id: "cpp-enums-section",
  title: "C++ Enums",
  subsections: [
    {
      id: "cpp-enums-intro",
      title: "C++ Enums",
      category: "C++ Enums",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Enums" 
        },
        { 
          type: "paragraph", 
          text: "An enum is a special type that represents a group of constants (unchangeable values)." 
        },
        { 
          type: "paragraph", 
          text: "To create an enum, use the enum keyword, followed by the name of the enum, and separate the enum items with a comma:" 
        },
        {
          type: "code",
          filename: "enum_declaration.cpp",
          code: `enum Level {\n  LOW,\n  MEDIUM,\n  HIGH\n};`
        },
        { 
          type: "note", 
          text: "Note that the last item does not need a comma." 
        },
        { 
          type: "paragraph", 
          text: "It is not required to use uppercase, but often considered as good practice." 
        },
        { 
          type: "paragraph", 
          text: "Enum is short for \"enumerations\", which means \"specifically listed\"." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Access the Enum" 
        },
        { 
          type: "paragraph", 
          text: "To access the enum, you must create a variable of it." 
        },
        { 
          type: "paragraph", 
          text: "Inside the main() method, specify the enum keyword, followed by the name of the enum (Level) and then the name of the enum variable (myVar in this example):" 
        },
        {
          type: "code",
          filename: "enum_variable.cpp",
          code: `enum Level myVar;`
        },
        { 
          type: "paragraph", 
          text: "Now that you have created an enum variable (myVar), you can assign a value to it." 
        },
        { 
          type: "paragraph", 
          text: "The assigned value must be one of the items inside the enum (LOW, MEDIUM or HIGH):" 
        },
        {
          type: "code",
          filename: "enum_assignment.cpp",
          code: `enum Level myVar = MEDIUM;`
        },
        { 
          type: "paragraph", 
          text: "By default, the first item (LOW) has the value 0, the second (MEDIUM) has the value 1, etc." 
        },
        { 
          type: "paragraph", 
          text: "If you now try to print myVar, it will output 1, which represents MEDIUM:" 
        },
        {
          type: "code",
          filename: "enum_example.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nenum Level {\n  LOW,\n  MEDIUM,\n  HIGH\n};\n\nint main() {\n  // Create an enum variable and assign a value to it\n  enum Level myVar = MEDIUM;\n\n  // Print the enum variable\n  cout << myVar << "\\n";\n\n  return 0;\n}`,
          result: "1"
        }
      ]
    },
    {
      id: "cpp-enums-change",
      title: "Enum Custom Values",
      category: "C++ Enums",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Change Values" 
        },
        { 
          type: "paragraph", 
          text: "As you know, the first item of an enum has the value 0. The second has the value 1, and so on." 
        },
        { 
          type: "paragraph", 
          text: "To make more sense of the values, you can easily change them:" 
        },
        {
          type: "code",
          filename: "enum_custom_values.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nenum Level {\n  LOW = 25,\n  MEDIUM = 50,\n  HIGH = 75\n};\n\nint main() {\n  enum Level myVar = MEDIUM;\n  cout << myVar << "\\n";  // Now outputs 50\n  return 0;\n}`,
          result: "50"
        }
      ]
    }
  ]
};
