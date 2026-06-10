export const stlQueueData = {
  id: "cpp-stl-queue-section",
  title: "C++ Stack, Queue & Deque",
  subsections: [
    {
      id: "cpp-stack",
      title: "C++ Stack",
      category: "C++ STL",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Stack" 
        },
        { 
          type: "paragraph", 
          text: "A stack stores multiple elements in a specific order, called LIFO (Last In, First Out). To visualize LIFO, think of a pile of pancakes, where pancakes are both added and removed from the top. When removing a pancake, it will always be the last one you added. Unlike vectors, elements in the stack are not accessed by index numbers. You can only access the element at the top of the stack." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Create and Add Elements to a Stack" 
        },
        { 
          type: "paragraph", 
          text: "To create a stack, use the stack keyword and define the element type inside angle brackets. Elements are added to the stack using the .push() function:" 
        },
        {
          type: "code",
          filename: "stack_creation.cpp",
          code: `#include <iostream>\n#include <stack>\n#include <string>\nusing namespace std;\n\nint main() {\n  // Create a stack of strings called cars\n  stack<string> cars;\n\n  // Add elements\n  cars.push("Volvo");\n  cars.push("BMW");\n  cars.push("Ford");\n  cars.push("Mazda");\n  \n  // The stack will look like this:\n  // Mazda (top element)\n  // Ford\n  // BMW\n  // Volvo\n  return 0;\n}`
        },
        { 
          type: "note", 
          text: "Note: You cannot initialize stack elements at the time of declaration using list literals like vectors." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Access and Change the Top Element" 
        },
        { 
          type: "paragraph", 
          text: "To access the top element, use the .top() function. You can also assign new values to .top() to modify it:" 
        },
        {
          type: "code",
          filename: "stack_access.cpp",
          code: `#include <iostream>\n#include <stack>\n#include <string>\nusing namespace std;\n\nint main() {\n  stack<string> cars;\n  cars.push("Volvo");\n  cars.push("BMW");\n  cars.push("Ford");\n  cars.push("Mazda");\n\n  cout << cars.top() << "\\n"; // Outputs Mazda\n\n  cars.top() = "Tesla";\n  cout << cars.top() << "\\n"; // Outputs Tesla\n  return 0;\n}`,
          result: "Mazda\nTesla"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Remove Elements" 
        },
        { 
          type: "paragraph", 
          text: "Use the .pop() function to remove the top element:" 
        },
        {
          type: "code",
          filename: "stack_pop.cpp",
          code: `#include <iostream>\n#include <stack>\n#include <string>\nusing namespace std;\n\nint main() {\n  stack<string> cars;\n  cars.push("Volvo");\n  cars.push("BMW");\n  cars.push("Ford");\n  cars.push("Mazda");\n\n  cars.pop(); // Removes Mazda\n  cout << cars.top() << "\\n"; // Outputs Ford\n  return 0;\n}`,
          result: "Ford"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Size and Empty" 
        },
        { 
          type: "paragraph", 
          text: "Check elements count using .size() and verify stack emptiness using .empty():" 
        },
        {
          type: "code",
          filename: "stack_size_empty.cpp",
          code: `#include <iostream>\n#include <stack>\n#include <string>\nusing namespace std;\n\nint main() {\n  stack<string> cars;\n  cout << cars.empty() << "\\n"; // Outputs 1\n  \n  cars.push("Volvo");\n  cout << cars.empty() << "\\n"; // Outputs 0\n  cout << cars.size() << "\\n";  // Outputs 1\n  return 0;\n}`,
          result: "1\n0\n1"
        }
      ]
    },
    {
      id: "cpp-queue",
      title: "C++ Queue",
      category: "C++ STL",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Queue" 
        },
        { 
          type: "paragraph", 
          text: "A queue stores multiple elements in a specific order, called FIFO (First In, First Out). Think of a line of customers in a grocery store checkout: the first person to join the queue is the first to check out and leave. Unlike vectors, elements cannot be accessed by index. You can only access the first (front) or last (back) element." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Create and Add Elements" 
        },
        { 
          type: "paragraph", 
          text: "Create a queue using the queue keyword and add items to the back of the queue using .push():" 
        },
        {
          type: "code",
          filename: "queue_push.cpp",
          code: `#include <iostream>\n#include <queue>\n#include <string>\nusing namespace std;\n\nint main() {\n  queue<string> cars;\n  cars.push("Volvo");\n  cars.push("BMW");\n  cars.push("Ford");\n  cars.push("Mazda");\n  \n  // Queue looks like:\n  // Volvo (front element)\n  // BMW\n  // Ford\n  // Mazda (back element)\n  return 0;\n}`
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Access and Modify Front/Back Elements" 
        },
        { 
          type: "paragraph", 
          text: "Use .front() and .back() to access or modify values at either end:" 
        },
        {
          type: "code",
          filename: "queue_access.cpp",
          code: `#include <iostream>\n#include <queue>\n#include <string>\nusing namespace std;\n\nint main() {\n  queue<string> cars;\n  cars.push("Volvo");\n  cars.push("BMW");\n  cars.push("Ford");\n  cars.push("Mazda");\n\n  cout << "Front: " << cars.front() << ", Back: " << cars.back() << "\\n";\n\n  cars.front() = "Tesla";\n  cars.back() = "VW";\n  cout << "New Front: " << cars.front() << ", New Back: " << cars.back() << "\\n";\n  return 0;\n}`,
          result: "Front: Volvo, Back: Mazda\nNew Front: Tesla, New Back: VW"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Remove Elements" 
        },
        { 
          type: "paragraph", 
          text: "Use .pop() to remove the front (oldest) element from the queue:" 
        },
        {
          type: "code",
          filename: "queue_pop.cpp",
          code: `#include <iostream>\n#include <queue>\n#include <string>\nusing namespace std;\n\nint main() {\n  queue<string> cars;\n  cars.push("Volvo");\n  cars.push("BMW");\n  cars.push("Ford");\n  cars.push("Mazda");\n\n  cars.pop(); // Removes Volvo\n  cout << cars.front() << "\\n"; // Outputs BMW\n  return 0;\n}`,
          result: "BMW"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Queue Size and Empty check" 
        },
        { 
          type: "paragraph", 
          text: "Find size with .size() and check if empty using .empty():" 
        },
        {
          type: "code",
          filename: "queue_size_empty.cpp",
          code: `#include <iostream>\n#include <queue>\n#include <string>\nusing namespace std;\n\nint main() {\n  queue<string> cars;\n  cars.push("Volvo");\n  cout << "Size: " << cars.size() << ", Empty: " << cars.empty() << "\\n";\n  return 0;\n}`,
          result: "Size: 1, Empty: 0"
        }
      ]
    },
    {
      id: "cpp-deque",
      title: "C++ Deque",
      category: "C++ STL",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Deque" 
        },
        { 
          type: "paragraph", 
          text: "A deque (double-ended queue) is a resizable sequence container. Unlike queue, elements can be added and removed from both ends (at the front and the back). Deques also support random access via index brackets []." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Create and Access Deque Elements" 
        },
        { 
          type: "paragraph", 
          text: "You can initialize deques with list literals and access elements using indexes or .at() functions:" 
        },
        {
          type: "code",
          filename: "deque_access.cpp",
          code: `#include <iostream>\n#include <deque>\n#include <string>\nusing namespace std;\n\nint main() {\n  deque<string> cars = {"Volvo", "BMW", "Ford", "Mazda"};\n  cout << cars[0] << "\\n";       // Outputs Volvo\n  cout << cars.at(1) << "\\n";    // Outputs BMW\n  cout << cars.front() << "\\n";  // Outputs Volvo\n  cout << cars.back() << "\\n";   // Outputs Mazda\n  return 0;\n}`,
          result: "Volvo\nBMW\nVolvo\nMassda"
        },
        { 
          type: "note", 
          text: "Note: The .at() function is preferred over square brackets [] because it throws an exception error if the index is out of bounds." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Add and Remove Elements" 
        },
        { 
          type: "paragraph", 
          text: "Use .push_front() / .push_back() to add and .pop_front() / .pop_back() to remove elements at either end:" 
        },
        {
          type: "code",
          filename: "deque_add_remove.cpp",
          code: `#include <iostream>\n#include <deque>\n#include <string>\nusing namespace std;\n\nint main() {\n  deque<string> cars = {"Volvo", "BMW", "Ford", "Mazda"};\n  cars.push_front("Tesla");\n  cars.push_back("VW");\n  cout << "Front: " << cars.front() << ", Back: " << cars.back() << "\\n";\n\n  cars.pop_front();\n  cars.pop_back();\n  cout << "Front: " << cars.front() << ", Back: " << cars.back() << "\\n";\n  return 0;\n}`,
          result: "Front: Tesla, Back: VW\nFront: Volvo, Back: Mazda"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Loop Through a Deque" 
        },
        { 
          type: "paragraph", 
          text: "Deques can be looped through using standard index-based for loops or cleaner for-each loops:" 
        },
        {
          type: "code",
          filename: "deque_loop.cpp",
          code: `#include <iostream>\n#include <deque>\n#include <string>\nusing namespace std;\n\nint main() {\n  deque<string> cars = {"Volvo", "BMW", "Ford", "Mazda"};\n  \n  for (int i = 0; i < cars.size(); i++) {\n    cout << cars[i] << " ";\n  }\n  cout << "\\n";\n\n  for (string car : cars) {\n    cout << car << " ";\n  }\n  cout << "\\n";\n  return 0;\n}`,
          result: "Volvo BMW Ford Mazda \nVolvo BMW Ford Mazda "
        }
      ]
    }
  ]
};
