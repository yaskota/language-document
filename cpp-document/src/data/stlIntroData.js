export const stlIntroData = {
  id: "cpp-stl-intro-section",
  title: "C++ STL & Vectors/Lists",
  subsections: [
    {
      id: "cpp-stl-intro",
      title: "Data Structures & STL",
      category: "C++ STL",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Data Structures and STL" 
        },
        { 
          type: "paragraph", 
          text: "Data structures are used to store and organize data. An array is an example of a data structure, which allows multiple elements to be stored in a single variable. C++ includes many other data structures as well, each is used to handle data in different ways. These are part of the C++ STL, which stands for The Standard Template Library." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "C++ STL" 
        },
        { 
          type: "paragraph", 
          text: "STL is a library that consists of different data structures and algorithms to effectively store and manipulate data. If we say that data structures store data, we can say that algorithms are used to solve different problems, often by searching through and manipulating those data structures. Using the right data structure and algorithm makes your program run faster, especially when working with lots of data." 
        },
        { 
          type: "paragraph", 
          text: "The most common data structures are:" 
        },
        {
          type: "table",
          headers: ["Data Structure", "Description"],
          rows: [
            ["Vector", "Stores elements like an array but can dynamically change in size. Adding and removing of elements are usually done at the end. Elements can be accessed by index."],
            ["List", "Stores elements sequentially, where each element is connected to the next. Adding and removing of elements can be done at both ends. Not accessible by index."],
            ["Stack", "Stores elements in a LIFO (Last In, First Out) order, where elements can only be added and removed from the top. Not accessible by index."],
            ["Queue", "Stores elements in a FIFO (First In, First Out) order, where elements are added at the end and removed from the front. Not accessible by index."],
            ["Deque", "Stores elements in a double-ended queue, where elements can be added and removed from both ends. Elements can be accessed by index."],
            ["Set", "Stores unique elements. Not accessible by index."],
            ["Map", "Stores elements in key/value pairs. Accessible by keys (not by index)."]
          ]
        },
        { 
          type: "paragraph", 
          text: "One thing they all have in common is that you must include the appropriate header file to use them:" 
        },
        {
          type: "code",
          filename: "stl_includes.cpp",
          code: `#include <vector> // Include vector library\n#include <list>   // Include list library\n#include <set>    // Include set library\n#include <map>    // Include map library\n#include <stack>  // Include stack library\n#include <queue>  // Include queue library`
        },
        { 
          type: "heading", 
          level: 2, 
          text: "STL Vector Quick Example" 
        },
        {
          type: "code",
          filename: "stl_quick_example.cpp",
          code: `#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nint main() {\n  // Create a vector called cars that will store strings\n  vector<string> cars = {"Volvo", "BMW", "Ford", "Mazda"};\n\n  // Print vector elements\n  for (string car : cars) {\n    cout << car << "\\n";\n  }\n  return 0;\n}`,
          result: "Volvo\nBMW\nFord\nMazda"
        }
      ]
    },
    {
      id: "cpp-vector",
      title: "C++ Vector",
      category: "C++ STL",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Vector" 
        },
        { 
          type: "paragraph", 
          text: "A vector in C++ is like a resizable array. Both vectors and arrays are data structures used to store multiple elements of the same data type. The difference is that the size of an array cannot be modified, whereas a vector can grow or shrink in size as needed." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Create a Vector" 
        },
        { 
          type: "paragraph", 
          text: "To create a vector, specify the vector keyword, specify the type of values inside angle brackets <>, and then specify the name of the vector:" 
        },
        {
          type: "code",
          filename: "vector_creation.cpp",
          code: `// Create an empty vector called cars that will store strings\nvector<string> cars;\n\n// Create and initialize elements\nvector<string> cars = {"Volvo", "BMW", "Ford", "Mazda"};`
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Access a Vector" 
        },
        { 
          type: "paragraph", 
          text: "You can access vector elements by index number inside square brackets []. Elements are 0-indexed:" 
        },
        {
          type: "code",
          filename: "vector_access.cpp",
          code: `#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nint main() {\n  vector<string> cars = {"Volvo", "BMW", "Ford", "Mazda"};\n  cout << cars[0] << "\\n";  // Outputs Volvo\n  cout << cars[1] << "\\n";  // Outputs BMW\n  return 0;\n}`,
          result: "Volvo\nBMW"
        },
        { 
          type: "paragraph", 
          text: "You can also use .front() and .back() to access the first and last elements respectively, or use .at() for bounds-safe index access:" 
        },
        {
          type: "code",
          filename: "vector_methods_access.cpp",
          code: `#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nint main() {\n  vector<string> cars = {"Volvo", "BMW", "Ford", "Mazda"};\n  cout << cars.front() << "\\n"; // Outputs Volvo\n  cout << cars.back() << "\\n";  // Outputs Mazda\n  cout << cars.at(1) << "\\n";   // Outputs BMW\n  return 0;\n}`,
          result: "Volvo\nMazda\nBMW"
        },
        { 
          type: "note", 
          text: "Note: The .at() function is often preferred over square brackets [] because it throws an out-of-range exception error if the requested index is invalid." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Change a Vector Element" 
        },
        { 
          type: "paragraph", 
          text: "To change the value of an element, you can refer to index or use the safer .at() function:" 
        },
        {
          type: "code",
          filename: "vector_modify.cpp",
          code: `#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nint main() {\n  vector<string> cars = {"Volvo", "BMW", "Ford", "Mazda"};\n  cars.at(0) = "Opel";\n  cout << cars.at(0) << "\\n"; // Outputs Opel\n  return 0;\n}`,
          result: "Opel"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Add and Remove Elements" 
        },
        { 
          type: "paragraph", 
          text: "To add elements to the end of a vector, use .push_back(). To remove the last element, use .pop_back():" 
        },
        {
          type: "code",
          filename: "vector_add_remove.cpp",
          code: `#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nint main() {\n  vector<string> cars = {"Volvo", "BMW", "Ford", "Mazda"};\n  cars.push_back("Tesla"); // Adds Tesla to the end\n  cout << "Size after push: " << cars.size() << "\\n";\n  \n  cars.pop_back(); // Removes Tesla\n  cout << "Size after pop: " << cars.size() << "\\n";\n  return 0;\n}`,
          result: "Size after push: 5\nSize after pop: 4"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Check Size and Empty" 
        },
        { 
          type: "paragraph", 
          text: "Use .size() to check how many elements exist, and .empty() which returns 1 (true) if empty and 0 (false) otherwise:" 
        },
        {
          type: "code",
          filename: "vector_size_empty.cpp",
          code: `#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nint main() {\n  vector<string> cars1;\n  vector<string> cars2 = {"Volvo", "BMW"};\n  cout << cars1.empty() << "\\n"; // Outputs 1\n  cout << cars2.empty() << "\\n"; // Outputs 0\n  cout << cars2.size() << "\\n";  // Outputs 2\n  return 0;\n}`,
          result: "1\n0\n2"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Loop Through a Vector" 
        },
        { 
          type: "paragraph", 
          text: "You can loop using a standard index for loop or a modern for-each loop:" 
        },
        {
          type: "code",
          filename: "vector_loop.cpp",
          code: `#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nint main() {\n  vector<string> cars = {"Volvo", "BMW", "Ford", "Mazda"};\n\n  // For loop with index\n  for (int i = 0; i < cars.size(); i++) {\n    cout << cars[i] << " ";\n  }\n  cout << "\\n";\n\n  // For-each loop\n  for (string car : cars) {\n    cout << car << " ";\n  }\n  cout << "\\n";\n  return 0;\n}`,
          result: "Volvo BMW Ford Mazda \nVolvo BMW Ford Mazda "
        }
      ]
    },
    {
      id: "cpp-list",
      title: "C++ List",
      category: "C++ STL",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ List" 
        },
        { 
          type: "paragraph", 
          text: "A list is similar to a vector in that it can store multiple elements of the same type and dynamically grow in size. However, two major differences between lists and vectors are: lists allow adding and removing elements from both ends efficiently, but lists do not support random access (meaning you cannot directly access elements by index numbers)." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Create and Access a List" 
        },
        { 
          type: "paragraph", 
          text: "You cannot access list elements by index, but you can access the first and last elements using .front() and .back() respectively:" 
        },
        {
          type: "code",
          filename: "list_access.cpp",
          code: `#include <iostream>\n#include <list>\n#include <string>\nusing namespace std;\n\nint main() {\n  list<string> cars = {"Volvo", "BMW", "Ford", "Mazda"};\n  cout << cars.front() << "\\n"; // Outputs Volvo\n  cout << cars.back() << "\\n";  // Outputs Mazda\n  return 0;\n}`,
          result: "Volvo\nMazda"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Change a List Element" 
        },
        { 
          type: "paragraph", 
          text: "You can modify elements at the front and back using .front() and .back() functions:" 
        },
        {
          type: "code",
          filename: "list_modify.cpp",
          code: `#include <iostream>\n#include <list>\n#include <string>\nusing namespace std;\n\nint main() {\n  list<string> cars = {"Volvo", "BMW", "Ford", "Mazda"};\n  cars.front() = "Opel";\n  cars.back() = "Toyota";\n  cout << cars.front() << ", " << cars.back() << "\\n";\n  return 0;\n}`,
          result: "Opel, Toyota"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Add and Remove Elements" 
        },
        { 
          type: "paragraph", 
          text: "Use .push_front() and .push_back() to add elements, and .pop_front() and .pop_back() to remove them:" 
        },
        {
          type: "code",
          filename: "list_add_remove.cpp",
          code: `#include <iostream>\n#include <list>\n#include <string>\nusing namespace std;\n\nint main() {\n  list<string> cars = {"Volvo", "BMW", "Ford", "Mazda"};\n  cars.push_front("Tesla");\n  cars.push_back("VW");\n  cout << "Front: " << cars.front() << ", Back: " << cars.back() << "\\n";\n\n  cars.pop_front();\n  cars.pop_back();\n  cout << "Front: " << cars.front() << ", Back: " << cars.back() << "\\n";\n  return 0;\n}`,
          result: "Front: Tesla, Back: VW\nFront: Volvo, Back: Mazda"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Loop Through a List" 
        },
        { 
          type: "paragraph", 
          text: "Since lists do not support index lookups, traditional index-based for loops cannot be used. The simplest way to loop is with a for-each loop:" 
        },
        {
          type: "code",
          filename: "list_loop.cpp",
          code: `#include <iostream>\n#include <list>\n#include <string>\nusing namespace std;\n\nint main() {\n  list<string> cars = {"Volvo", "BMW", "Ford", "Mazda"};\n  for (string car : cars) {\n    cout << car << " ";\n  }\n  cout << "\\n";\n  return 0;\n}`,
          result: "Volvo BMW Ford Mazda "
        }
      ]
    }
  ]
};
