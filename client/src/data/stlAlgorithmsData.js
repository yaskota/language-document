export const stlAlgorithmsData = {
  id: "cpp-stl-algorithms-section",
  title: "C++ Iterators & Algorithms",
  subsections: [
    {
      id: "cpp-iterators",
      title: "C++ Iterators",
      category: "C++ STL",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Iterators" 
        },
        { 
          type: "paragraph", 
          text: "Iterators are used to access and iterate through elements of data structures (vectors, sets, maps, etc.) by \"pointing\" to them. It is called an \"iterator\" because \"iterating\" is the technical term for looping." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Iterate Through a Vector" 
        },
        { 
          type: "paragraph", 
          text: "To loop through a vector using an iterator, declare a matching iterator type, initialize it to the container's beginning (.begin()), increment it (++it) until it reaches the container's end boundary (.end()), and dereference (*it) to read elements:" 
        },
        {
          type: "code",
          filename: "iterator_basic.cpp",
          code: `#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nint main() {\n  vector<string> cars = {"Volvo", "BMW", "Ford", "Mazda"};\n\n  // Create a vector iterator called it\n  vector<string>::iterator it;\n\n  // Loop through the vector with the iterator\n  for (it = cars.begin(); it != cars.end(); ++it) {\n    cout << *it << "\\n";\n  }\n  return 0;\n}`,
          result: "Volvo\nBMW\nFord\nMazda"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "What is begin() and end()?" 
        },
        { 
          type: "paragraph", 
          text: "begin() and end() are functions belonging to sequence and associative data structures: begin() returns an iterator pointing to the first element, while end() returns an iterator pointing to one position AFTER the last element (the boundary indicator)." 
        },
        {
          type: "list",
          items: [
            "cars.begin() points to Volvo (index 0)",
            "cars.begin() + 1 points to BMW (index 1)",
            "cars.begin() + 2 points to Ford (index 2)",
            "cars.end() - 1 points to Mazda (the last element)"
          ]
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Modify Values via Iterators" 
        },
        { 
          type: "paragraph", 
          text: "Iterators reference concrete memory positions, allowing you to edit values directly without copies:" 
        },
        {
          type: "code",
          filename: "iterator_modify.cpp",
          code: `#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nint main() {\n  vector<string> cars = {"Volvo", "BMW", "Ford"};\n  vector<string>::iterator it = cars.begin();\n  *it = "Tesla"; // Modify value at index 0\n  cout << cars[0] << "\\n"; // Outputs Tesla\n  return 0;\n}`,
          result: "Tesla"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "The auto Keyword" 
        },
        { 
          type: "paragraph", 
          text: "In C++11 and later, you can use the auto keyword to simplify iterator declarations, letting the compiler deduce type bindings:" 
        },
        {
          type: "code",
          filename: "iterator_auto.cpp",
          code: `#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nint main() {\n  vector<string> cars = {"Volvo", "BMW", "Ford"};\n  for (auto it = cars.begin(); it != cars.end(); ++it) {\n    cout << *it << " ";\n  }\n  cout << "\\n";\n  return 0;\n}`,
          result: "Volvo BMW Ford "
        },
        { 
          type: "heading", 
          level: 2, 
          text: "For-Each Loop vs. Iterators" 
        },
        { 
          type: "paragraph", 
          text: "When you are just reading elements, use a for-each loop because it is cleaner. However, when you need to modify elements during iteration (e.g. erasing elements on the fly), you must use iterators:" 
        },
        {
          type: "code",
          filename: "iterator_erase.cpp",
          code: `#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nint main() {\n  vector<string> cars = {"Volvo", "BMW", "Ford", "Mazda"};\n  for (auto it = cars.begin(); it != cars.end(); ) {\n    if (*it == "BMW") {\n      it = cars.erase(it); // Safely remove element and update iterator\n    } else {\n      ++it;\n    }\n  }\n  for (const string& car : cars) {\n    cout << car << " ";\n  }\n  cout << "\\n";\n  return 0;\n}`,
          result: "Volvo Ford Mazda "
        }
      ]
    },
    {
      id: "cpp-algorithms",
      title: "C++ Algorithms",
      category: "C++ STL",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Algorithms" 
        },
        { 
          type: "paragraph", 
          text: "Algorithms are used to solve sorting, searching, and modifying problems on data structures using iterator parameters. To use these functions, include the <algorithm> library:" 
        },
        {
          type: "code",
          filename: "algorithm_include.cpp",
          code: `#include <algorithm>`
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Sorting Algorithms" 
        },
        { 
          type: "paragraph", 
          text: "To sort elements in a data structure, use the sort() function. By default, sort sorts elements in ascending order (alphabetically for strings and numerically for integers). To reverse sort, pass rbegin() and rend():" 
        },
        {
          type: "code",
          filename: "algorithm_sort.cpp",
          code: `#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n  vector<string> cars = {"Volvo", "BMW", "Ford", "Mazda"};\n  sort(cars.begin(), cars.end()); // Sort alphabetically\n  for (string c : cars) cout << c << " ";\n  cout << "\\n";\n\n  vector<int> numbers = {1, 7, 3, 5, 9, 2};\n  sort(numbers.rbegin(), numbers.rend()); // Sort descending\n  for (int n : numbers) cout << n << " ";\n  cout << "\\n";\n  return 0;\n}`,
          result: "BMW Ford Mazda Volvo \n9 7 5 3 2 1 "
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Searching Algorithms" 
        },
        { 
          type: "paragraph", 
          text: "Search values with find() (returns an iterator to the item or end() if not found), upper_bound() (first element greater than search value on sorted collections), or min_element() and max_element() iterators:" 
        },
        {
          type: "code",
          filename: "algorithm_search.cpp",
          code: `#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n  vector<int> numbers = {1, 7, 3, 5, 9, 2};\n\n  // Find number 3\n  auto it = find(numbers.begin(), numbers.end(), 3);\n  if (it != numbers.end()) {\n    cout << "Found number: " << *it << "\\n";\n  }\n\n  // Find smallest/largest elements\n  auto minIt = min_element(numbers.begin(), numbers.end());\n  auto maxIt = max_element(numbers.begin(), numbers.end());\n  cout << "Min: " << *minIt << ", Max: " << *maxIt << "\\n";\n  return 0;\n}`,
          result: "Found number: 3\nMin: 1, Max: 9"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Modifying Algorithms" 
        },
        { 
          type: "paragraph", 
          text: "Copy elements from one vector to another using copy(), or overwrite elements with a specific value using fill():" 
        },
        {
          type: "code",
          filename: "algorithm_modify.cpp",
          code: `#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n  vector<int> numbers = {1, 7, 3, 5, 9, 2};\n  vector<int> copiedNumbers(6);\n\n  // Copy elements\n  copy(numbers.begin(), numbers.end(), copiedNumbers.begin());\n  cout << "Copied index 1: " << copiedNumbers[1] << "\\n";\n\n  // Fill elements\n  fill(numbers.begin(), numbers.end(), 35);\n  cout << "Filled index 1: " << numbers[1] << "\\n";\n  return 0;\n}`,
          result: "Copied index 1: 7\nFilled index 1: 35"
        }
      ]
    }
  ]
};
