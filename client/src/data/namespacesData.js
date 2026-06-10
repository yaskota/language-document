export const namespacesData = {
  id: "cpp-namespaces-section",
  title: "C++ Namespaces",
  subsections: [
    {
      id: "cpp-namespaces-intro",
      title: "C++ Namespaces",
      category: "C++ Namespaces",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Namespaces" 
        },
        { 
          type: "paragraph", 
          text: "A namespace is a way to group related code together under a name. It helps you avoid naming conflicts when your code grows or when you use code from multiple sources." 
        },
        { 
          type: "paragraph", 
          text: "Think of a namespace like a folder: you can have a variable named x in two different folders, and they won't clash." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Why Use Namespaces?" 
        },
        {
          type: "list",
          items: [
            "To avoid name conflicts, especially in larger projects",
            "To organize code into logical groups",
            "To separate your code from code in libraries"
          ]
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Basic Namespace Example" 
        },
        { 
          type: "paragraph", 
          text: "Here we define a variable called x inside a namespace called MyNamespace:" 
        },
        {
          type: "code",
          filename: "namespace_basic.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nnamespace MyNamespace {\n  int x = 42;\n}\n\nint main() {\n  cout << MyNamespace::x << "\\n";\n  return 0;\n}`,
          result: "42"
        },
        { 
          type: "paragraph", 
          text: "We use MyNamespace::x to access the variable inside the namespace." 
        }
      ]
    },
    {
      id: "cpp-namespaces-using",
      title: "using namespace Keyword",
      category: "C++ Namespaces",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "The using namespace Keyword" 
        },
        { 
          type: "paragraph", 
          text: "If you don't want to write the namespace name every time you access the variable, you can use the using keyword:" 
        },
        {
          type: "code",
          filename: "namespace_using.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nnamespace MyNamespace {\n  int x = 42;\n}\n\nusing namespace MyNamespace;\n\nint main() {\n  cout << x << "\\n";  // No need to write MyNamespace::x\n  return 0;\n}`,
          result: "42"
        },
        { 
          type: "note", 
          text: "Warning: In large programs, using using namespace can cause name conflicts. It is often better to use the full qualified name like MyNamespace::x instead." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "The std Namespace" 
        },
        { 
          type: "paragraph", 
          text: "In C++, things like cout, cin, and endl belong to the Standard Library. These are all part of a namespace called std, which stands for standard. That means you normally have to write std::cout, std::cin, and so on." 
        },
        { 
          type: "paragraph", 
          text: "To make your code shorter, you can add: using namespace std; to use cout, cin, and endl without writing std:: every time." 
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Without using namespace std" 
        },
        {
          type: "code",
          filename: "without_std.cpp",
          code: `#include <iostream>\n\nint main() {\n  std::cout << "Hello World!\\n";\n  return 0;\n}`,
          result: "Hello World!"
        },
        { 
          type: "heading", 
          level: 3, 
          text: "With using namespace std" 
        },
        {
          type: "code",
          filename: "with_std.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello World!\\n";\n  return 0;\n}`,
          result: "Hello World!"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Should You Always Use It?" 
        },
        { 
          type: "paragraph", 
          text: "For small programs and learning, using namespace std is fine. But in large projects, it is better to write std:: before each item. This prevents conflicts if different libraries have functions or variables with the same name." 
        }
      ]
    }
  ]
};
