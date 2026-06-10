export const examplesData = {
  id: "cpp-examples-section",
  title: "C++ Examples",
  subsections: [
    {
      id: "cpp-examples-add",
      title: "Add Two Numbers",
      category: "C++ Examples",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Add Two Numbers" 
        },
        { 
          type: "paragraph", 
          text: "Learn how to add two numbers in C++:" 
        },
        {
          type: "code",
          filename: "add_two.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int x = 5;\n  int y = 6;\n  int sum = x + y;\n  cout << sum << "\\n";\n  return 0;\n}`,
          result: "11"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Add Two Numbers with User Input" 
        },
        { 
          type: "paragraph", 
          text: "In this example, the user must input two numbers. Then we print the sum by calculating (adding) the two numbers:" 
        },
        {
          type: "code",
          filename: "add_user_input.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int x, y;\n  int sum;\n  cout << "Type a number: ";\n  cin >> x;\n  cout << "Type another number: ";\n  cin >> y;\n  sum = x + y;\n  cout << "Sum is: " << sum << "\\n";\n  return 0;\n}`
        }
      ]
    },
    {
      id: "cpp-examples-random",
      title: "Random Numbers",
      category: "C++ Examples",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Random Number" 
        },
        { 
          type: "paragraph", 
          text: "You can use the rand() function, found in the <cstdlib> library, to generate a random number:" 
        },
        {
          type: "code",
          filename: "random_basic.cpp",
          code: `#include <iostream>\n#include <cstdlib>\nusing namespace std;\n\nint main() {\n  cout << rand() << "\\n";\n  return 0;\n}`
        },
        { 
          type: "paragraph", 
          text: "To get more control over the random number, for example, if you only want a random number between 0 and 100, you can use the following formula:" 
        },
        {
          type: "code",
          filename: "random_range.cpp",
          code: `#include <iostream>\n#include <cstdlib>\nusing namespace std;\n\nint main() {\n  // Generate a random number between 0 and 100\n  int randomNum = rand() % 101;\n  cout << randomNum << "\\n";\n  return 0;\n}`
        },
        { 
          type: "note", 
          text: "Note: The examples above just outputs a random number once. They don't output different random numbers each time the program runs. To fix this, you can use the srand() function and add the time() function from the <ctime> library." 
        },
        { 
          type: "paragraph", 
          text: "This will generate a random number from 0 to 100 each time the program runs:" 
        },
        {
          type: "code",
          filename: "random_seeded.cpp",
          code: `#include <iostream>\n#include <cstdlib>\n#include <ctime>\nusing namespace std;\n\nint main() {\n  // Get a different random number each time the program runs\n  srand(time(0));\n\n  // Generate a random number between 0 and 100\n  int randomNum = rand() % 101;\n  cout << randomNum << "\\n";\n  return 0;\n}`
        }
      ]
    }
  ]
};
