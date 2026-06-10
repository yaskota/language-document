export const userInputData = {
  id: "cpp-user-input-section",
  title: "C++ User Input",
  subsections: [
    {
      id: "cpp-user-input",
      title: "C++ User Input",
      category: "C++ User Input",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ User Input" 
        },
        { 
          type: "paragraph", 
          text: "You have already learned that cout is used to output (print) values. Now we will use cin to get user input." 
        },
        { 
          type: "paragraph", 
          text: "cin is a predefined variable that reads data from the keyboard with the extraction operator (>>)." 
        },
        { 
          type: "paragraph", 
          text: "In the following example, the user can input a number, which is stored in the variable x. Then we print the value of x:" 
        },
        {
          type: "code",
          filename: "user_input.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int x; \n  cout << "Type a number: "; // Type a number and press enter\n  cin >> x; // Get user input from the keyboard\n  cout << "Your number is: " << x; // Display the input value\n  return 0;\n}`
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Good To Know" 
        },
        {
          type: "list",
          items: [
            "cout is pronounced \"see-out\". Used for output, and uses the insertion operator (<<)",
            "cin is pronounced \"see-in\". Used for input, and uses the extraction operator (>>)"
          ]
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Creating a Simple Calculator" 
        },
        { 
          type: "paragraph", 
          text: "In this example, the user must input two numbers. Then we print the sum by calculating (adding) the two numbers:" 
        },
        {
          type: "code",
          filename: "calculator.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int x, y;\n  int sum;\n  cout << "Type a number: ";\n  cin >> x;\n  cout << "Type another number: ";\n  cin >> y;\n  sum = x + y;\n  cout << "Sum is: " << sum;\n  return 0;\n}`
        }
      ]
    }
  ]
};
