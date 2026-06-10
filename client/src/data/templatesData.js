export const templatesData = {
  id: "cpp-templates-section",
  title: "C++ Templates",
  subsections: [
    {
      id: "cpp-templates-intro",
      title: "Function Templates",
      category: "C++ Templates",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Templates" 
        },
        { 
          type: "paragraph", 
          text: "Templates let you write a function or class that works with different data types. They help avoid repeating code and make programs more flexible." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "C++ Function Templates" 
        },
        { 
          type: "paragraph", 
          text: "You can create a function template by using the template keyword:" 
        },
        {
          type: "code",
          filename: "template_syntax.cpp",
          code: `template <typename T>\nreturn_type function_name(T parameter) {\n  // code\n}`
        },
        {
          type: "list",
          items: [
            "T is a placeholder for a data type (like int, float, etc.).",
            "You can use any name instead of T, but T is common."
          ]
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Function Template Example" 
        },
        {
          type: "code",
          filename: "function_template.cpp",
          code: `#include <iostream>\nusing namespace std;\n\ntemplate <typename T>\nT add(T a, T b) {\n  return a + b;\n}\n\nint main() {\n  cout << add<int>(5, 3) << "\\n";\n  cout << add<double>(2.5, 1.5) << "\\n";\n  return 0;\n}`,
          result: "8\n4"
        },
        { 
          type: "paragraph", 
          text: "In the example above, add<int>(5, 3) tells the compiler to use int for T, while add<double>(2.5, 1.5) tells it to use double." 
        }
      ]
    },
    {
      id: "cpp-templates-class",
      title: "Class Templates",
      category: "C++ Templates",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Class Templates" 
        },
        { 
          type: "paragraph", 
          text: "You can also use templates to make classes that work with any data type:" 
        },
        {
          type: "code",
          filename: "class_template_syntax.cpp",
          code: `template <typename T>\nclass ClassName {\n  // members and methods using T\n};`
        },
        { 
          type: "paragraph", 
          text: "The example below defines a template class Box that can store and display a value of any data type, and then creates one box for an int and one for a string:" 
        },
        {
          type: "code",
          filename: "class_template_box.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\ntemplate <typename T>\nclass Box {\n  public:\n    T value;\n    Box(T v) {\n      value = v;\n    }\n    void show() {\n      cout << "Value: " << value << "\\n";\n    }\n};\n\nint main() {\n  Box<int> intBox(50);\n  Box<string> strBox("Hello");\n\n  intBox.show();\n  strBox.show();\n  return 0;\n}`,
          result: "Value: 50\nValue: Hello"
        },
        { 
          type: "paragraph", 
          text: "And this example defines a template class Pair that stores two values of different types and displays them, then creates one pair for a person's name and age, and another for an ID and score:" 
        },
        {
          type: "code",
          filename: "class_template_pair.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\ntemplate <typename T1, typename T2>\nclass Pair {\n  public:\n    T1 first;\n    T2 second;\n\n    Pair(T1 a, T2 b) {\n      first = a;\n      second = b;\n    }\n\n    void display() {\n      cout << "First: " << first << ", Second: " << second << "\\n";\n    }\n};\n\nint main() {\n  Pair<string, int> person("John", 30);\n  Pair<int, double> score(51, 9.5);\n\n  person.display();\n  score.display();\n\n  return 0;\n}`,
          result: "First: John, Second: 30\nFirst: 51, Second: 9.5"
        }
      ]
    }
  ]
};
