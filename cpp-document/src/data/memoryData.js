export const memoryData = {
  id: "cpp-memory-section",
  title: "C++ Memory",
  subsections: [
    {
      id: "cpp-memory-intro",
      title: "Memory Management",
      category: "C++ Memory",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Memory Management" 
        },
        { 
          type: "paragraph", 
          text: "Memory management is the process of controlling how much memory your program uses - and how it is used. This includes creating, using, and releasing memory when it's no longer needed." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Memory in C++" 
        },
        { 
          type: "paragraph", 
          text: "When you create a variable in C++, the compiler automatically reserves space in memory for it." 
        },
        { 
          type: "paragraph", 
          text: "For example:" 
        },
        {
          type: "code",
          filename: "automatic_memory.cpp",
          code: "int myNumber = 10;"
        },
        { 
          type: "paragraph", 
          text: "The line above tells the program: \"I need space to store an integer.\" C++ handles this memory automatically, so in this case, you don't have to worry about managing memory." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Get Memory Size" 
        },
        { 
          type: "paragraph", 
          text: "You can check how much memory a variable type uses with the sizeof operator:" 
        },
        {
          type: "code",
          filename: "sizeof_types.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int myInt;\n  float myFloat;\n  double myDouble;\n  char myChar;\n\n  cout << sizeof(myInt) << "\\n";     // 4 bytes (typically)\n  cout << sizeof(myFloat) << "\\n";   // 4 bytes\n  cout << sizeof(myDouble) << "\\n";  // 8 bytes\n  cout << sizeof(myChar) << "\\n";    // 1 byte\n  return 0;\n}`,
          result: "4\n4\n8\n1"
        }
      ]
    },
    {
      id: "cpp-memory-dynamic",
      title: "Dynamic Memory (new/delete)",
      category: "C++ Memory",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "The new Keyword" 
        },
        { 
          type: "paragraph", 
          text: "The new keyword lets you manage memory yourself." 
        },
        { 
          type: "paragraph", 
          text: "In the example below, we create memory space for an integer using new, store the value 35 in it, and print it using a pointer:" 
        },
        {
          type: "code",
          filename: "new_memory.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int* ptr = new int;\n  *ptr = 35;\n  cout << *ptr << "\\n";\n  delete ptr; // Free memory space\n  return 0;\n}`,
          result: "35"
        },
        { 
          type: "paragraph", 
          text: "Explanation:" 
        },
        {
          type: "list",
          items: [
            "new int creates memory space for one integer",
            "ptr stores the address of that space",
            "*ptr = 35; stores the number 35",
            "cout << *ptr; prints the value"
          ]
        },
        { 
          type: "paragraph", 
          text: "So we used new to create memory, and ptr to access it." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "The delete Keyword" 
        },
        { 
          type: "paragraph", 
          text: "When you create something with new, it's your job to remove it when you're done." 
        },
        { 
          type: "paragraph", 
          text: "To do that, use delete:" 
        },
        {
          type: "code",
          filename: "delete_syntax.cpp",
          code: "delete ptr;"
        }
      ]
    }
  ]
};
