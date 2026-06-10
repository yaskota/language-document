export const stlSetMapData = {
  id: "cpp-stl-set-map-section",
  title: "C++ Set & Map",
  subsections: [
    {
      id: "cpp-set",
      title: "C++ Set",
      category: "C++ STL",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Set" 
        },
        { 
          type: "paragraph", 
          text: "A set stores unique elements where elements are sorted automatically in ascending order. All values in a set are unique, meaning equal or duplicate values are ignored. You can add or remove elements, but the value of an existing element cannot be changed. Sets cannot be accessed by index numbers, because the order is based on sorting and not indexing." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Create a Set" 
        },
        { 
          type: "paragraph", 
          text: "To create a set, specify the set keyword, specify the type of values inside angle brackets <>, and then the name of the set:" 
        },
        {
          type: "code",
          filename: "set_creation.cpp",
          code: `#include <iostream>\n#include <set>\n#include <string>\nusing namespace std;\n\nint main() {\n  // Create a set called cars that will store strings\n  set<string> cars = {"Volvo", "BMW", "Ford", "Mazda"};\n\n  // Print set elements\n  for (string car : cars) {\n    cout << car << "\\n";\n  }\n  return 0;\n}`,
          result: "BMW\nFord\nMazda\nVolvo"
        },
        { 
          type: "paragraph", 
          text: "As you can see, the elements in the set are sorted alphabetically automatically. Storing integers sorts them numerically:" 
        },
        {
          type: "code",
          filename: "set_integers.cpp",
          code: `#include <iostream>\n#include <set>\nusing namespace std;\n\nint main() {\n  set<int> numbers = {1, 7, 3, 2, 5, 9};\n  for (int num : numbers) {\n    cout << num << "\\n";\n  }\n  return 0;\n}`,
          result: "1\n2\n3\n5\n7\n9"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Sort a Set in Descending Order" 
        },
        { 
          type: "paragraph", 
          text: "By default, elements in a set are sorted in ascending order. To reverse the order, use the greater<type> functor inside the angle brackets:" 
        },
        {
          type: "code",
          filename: "set_descending.cpp",
          code: `#include <iostream>\n#include <set>\nusing namespace std;\n\nint main() {\n  // Sort elements in a set in descending order\n  set<int, greater<int>> numbers = {1, 7, 3, 2, 5, 9};\n  for (int num : numbers) {\n    cout << num << "\\n";\n  }\n  return 0;\n}`,
          result: "9\n7\n5\n3\n2\n1"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Unique Elements" 
        },
        { 
          type: "paragraph", 
          text: "Elements in a set are unique. Duplicate elements are ignored:" 
        },
        {
          type: "code",
          filename: "set_unique.cpp",
          code: `#include <iostream>\n#include <set>\n#include <string>\nusing namespace std;\n\nint main() {\n  set<string> cars = {"Volvo", "BMW", "Ford", "BMW", "Mazda"};\n  for (string car : cars) {\n    cout << car << "\\n";\n  }\n  return 0;\n}`,
          result: "BMW\nFord\nMazda\nVolvo"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Add and Remove Elements" 
        },
        { 
          type: "paragraph", 
          text: "To add elements, use .insert(). To remove specific elements, use .erase(), and to clear everything, use .clear():" 
        },
        {
          type: "code",
          filename: "set_add_remove.cpp",
          code: `#include <iostream>\n#include <set>\n#include <string>\nusing namespace std;\n\nint main() {\n  set<string> cars = {"Volvo", "BMW", "Ford", "Mazda"};\n  cars.insert("Tesla");\n  cout << "Size after insert: " << cars.size() << "\\n";\n\n  cars.erase("Volvo");\n  cout << "Size after erase: " << cars.size() << "\\n";\n\n  cars.clear();\n  cout << "Size after clear: " << cars.size() << "\\n";\n  return 0;\n}`,
          result: "Size after insert: 5\nSize after erase: 4\nSize after clear: 0"
        }
      ]
    },
    {
      id: "cpp-map",
      title: "C++ Map",
      category: "C++ STL",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Map" 
        },
        { 
          type: "paragraph", 
          text: "A map stores elements in key/value pairs. Elements in a map are accessible by keys (not index), and each key is unique. The map automatically sorts elements in ascending order by their keys." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Create and Access a Map" 
        },
        { 
          type: "paragraph", 
          text: "To create a map, specify both key and value types inside angle brackets: map<key_type, value_type> mapName. You can access elements by key inside brackets [] or using the safer .at() function:" 
        },
        {
          type: "code",
          filename: "map_access.cpp",
          code: `#include <iostream>\n#include <map>\n#include <string>\nusing namespace std;\n\nint main() {\n  // Create a map storing name and age\n  map<string, int> people = { {"John", 32}, {"Adele", 45}, {"Bo", 29} };\n\n  cout << "John is: " << people["John"] << "\\n";\n  cout << "Adele is: " << people.at("Adele") << "\\n";\n  return 0;\n}`,
          result: "John is: 32\nAdele is: 45"
        },
        { 
          type: "note", 
          text: "Note: The .at() function is often preferred because it throws an exception error if the key does not exist, whereas brackets [] will insert a default-constructed value for that key." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Change Values" 
        },
        { 
          type: "paragraph", 
          text: "You can update values using square brackets or the .at() method:" 
        },
        {
          type: "code",
          filename: "map_modify.cpp",
          code: `#include <iostream>\n#include <map>\n#include <string>\nusing namespace std;\n\nint main() {\n  map<string, int> people = { {"John", 32}, {"Adele", 45}, {"Bo", 29} };\n  people.at("John") = 50;\n  cout << "John is: " << people.at("John") << "\\n";\n  return 0;\n}`,
          result: "John is: 50"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Add and Remove Elements" 
        },
        { 
          type: "paragraph", 
          text: "To add elements, use square brackets [] or the .insert() function. Use .erase(key) to remove a specific key/value pair:" 
        },
        {
          type: "code",
          filename: "map_add_remove.cpp",
          code: `#include <iostream>\n#include <map>\n#include <string>\nusing namespace std;\n\nint main() {\n  map<string, int> people = { {"John", 32}, {"Bo", 29} };\n  people["Jenny"] = 22;           // Add element\n  people.insert({"Liam", 24});   // Add element\n  cout << "Size: " << people.size() << "\\n";\n\n  people.erase("John");           // Remove by key\n  cout << "Size after erase: " << people.size() << "\\n";\n  return 0;\n}`,
          result: "Size: 4\nSize after erase: 3"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Unique Keys Check" 
        },
        { 
          type: "paragraph", 
          text: "A map cannot have equal keys. Duplicate keys inserted later are ignored. You can check if a key exists using .count(key), which returns 1 if present and 0 otherwise:" 
        },
        {
          type: "code",
          filename: "map_count.cpp",
          code: `#include <iostream>\n#include <map>\n#include <string>\nusing namespace std;\n\nint main() {\n  map<string, int> people = { {"John", 32}, {"Adele", 45} };\n  people.insert({"John", 40}); // Duplicate key, ignored!\n  \n  cout << "John count: " << people.count("John") << "\\n";\n  cout << "Jenny count: " << people.count("Jenny") << "\\n";\n  return 0;\n}`,
          result: "John count: 1\nJenny count: 0"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Loop Through a Map" 
        },
        { 
          type: "paragraph", 
          text: "You can loop through map key-value pairs with a for-each loop. Use the auto keyword to handle pair typing automatically. Access keys via .first and values via .second:" 
        },
        {
          type: "code",
          filename: "map_loop.cpp",
          code: `#include <iostream>\n#include <map>\n#include <string>\nusing namespace std;\n\nint main() {\n  map<string, int> people = { {"John", 32}, {"Adele", 45}, {"Bo", 29} };\n  for (auto person : people) {\n    cout << person.first << " is: " << person.second << "\\n";\n  }\n  return 0;\n}`,
          result: "Adele is: 45\nBo is: 29\nJohn is: 32"
        }
      ]
    }
  ]
};
