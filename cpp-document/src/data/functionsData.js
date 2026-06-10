export const functionsData = {
  id: "cpp-functions-section",
  title: "C++ Functions",
  subsections: [
    {
      id: "cpp-functions-intro",
      title: "Create & Call Functions",
      category: "C++ Functions",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Functions" 
        },
        { 
          type: "paragraph", 
          text: "C++ provides some pre-defined functions, such as main(), which is used to execute code. But you can also create your own functions to perform certain actions." 
        },
        { 
          type: "paragraph", 
          text: "To create (often referred to as declare) a function, specify the name of the function, followed by parentheses ():" 
        },
        {
          type: "heading",
          level: 3,
          text: "Syntax"
        },
        {
          type: "code",
          filename: "Syntax",
          code: `void myFunction() {\n  // code to be executed\n}`
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Example Explained" 
        },
        {
          type: "list",
          items: [
            "myFunction() is the name of the function",
            "void means that the function does not have a return value.",
            "Inside the function (the body), add code that defines what the function should do"
          ]
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Call a Function" 
        },
        { 
          type: "paragraph", 
          text: "Declared functions are not executed immediately. They are \"saved for later use\", and will be executed later, when they are called." 
        },
        { 
          type: "paragraph", 
          text: "To call a function, write the function's name followed by two parentheses () and a semicolon ;" 
        },
        { 
          type: "paragraph", 
          text: "In the following example, myFunction() is used to print a text (the action), when it is called:" 
        },
        {
          type: "code",
          filename: "call_function.cpp",
          code: `#include <iostream>\nusing namespace std;\n\n// Create a function\nvoid myFunction() {\n  cout << "I just got executed!\\n";\n}\n\nint main() {\n  myFunction(); // call the function\n  return 0;\n}`,
          result: "I just got executed!"
        },
        { 
          type: "paragraph", 
          text: "A function can be called multiple times:" 
        },
        {
          type: "code",
          filename: "call_multiple.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nvoid myFunction() {\n  cout << "I just got executed!\\n";\n}\n\nint main() {\n  myFunction();\n  myFunction();\n  myFunction();\n  return 0;\n}`,
          result: "I just got executed!\nI just got executed!\nI just got executed!"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Function Declaration and Definition" 
        },
        { 
          type: "paragraph", 
          text: "A C++ function consists of two parts:" 
        },
        {
          type: "list",
          items: [
            "Declaration: the return type, the name of the function, and parameters (if any)",
            "Definition: the body of the function (code to be executed)"
          ]
        },
        {
          type: "code",
          filename: "declaration_vs_definition.cpp",
          code: `void myFunction() { // declaration\n  // the body of the function (definition)\n}`
        },
        { 
          type: "note", 
          text: "Note: If a user-defined function, such as myFunction() is declared after the main() function, a compiler error will occur." 
        },
        {
          type: "code",
          filename: "error_after_main.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  myFunction(); // compiler doesn't know myFunction yet!\n  return 0;\n}\n\nvoid myFunction() {\n  cout << "I just got executed!\\n";\n}`
        },
        { 
          type: "paragraph", 
          text: "However, it is possible to separate the declaration and the definition of the function - for code optimization. You will often see C++ programs that have function declaration above main(), and function definition below main(). This makes the code better organized and easier to read:" 
        },
        {
          type: "code",
          filename: "function_prototyping.cpp",
          code: `#include <iostream>\nusing namespace std;\n\n// Function declaration (prototype)\nvoid myFunction();\n\n// The main method\nint main() {\n  myFunction();  // call the function\n  return 0;\n}\n\n// Function definition\nvoid myFunction() {\n  cout << "I just got executed!\\n";\n}`,
          result: "I just got executed!"
        }
      ]
    },
    {
      id: "cpp-functions-params",
      title: "Parameters & Return Values",
      category: "C++ Functions",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Parameters and Arguments" 
        },
        { 
          type: "paragraph", 
          text: "Information can be passed to functions as a parameter. Parameters act as variables inside the function. Parameters are specified after the function name, inside the parentheses. You can add as many parameters as you want, just separate them with a comma:" 
        },
        {
          type: "heading",
          level: 3,
          text: "Syntax"
        },
        {
          type: "code",
          filename: "Syntax",
          code: `void functionName(parameter1, parameter2, parameter3) {\n  // code to be executed\n}`
        },
        { 
          type: "paragraph", 
          text: "The following example has a function that takes a string called fname as parameter. When the function is called, we pass along a first name, which is used inside the function to print the full name:" 
        },
        {
          type: "code",
          filename: "fname_param.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nvoid myFunction(string fname) {\n  cout << fname << " Refsnes\\n";\n}\n\nint main() {\n  myFunction("Liam");\n  myFunction("Jenny");\n  myFunction("Anja");\n  return 0;\n}`,
          result: "Liam Refsnes\nJenny Refsnes\nAnja Refsnes"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Default Parameter Value" 
        },
        { 
          type: "paragraph", 
          text: "You can also use a default parameter value, by using the equals sign (=). If we call the function without an argument, it uses the default value (\"Norway\"):" 
        },
        {
          type: "code",
          filename: "default_param.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nvoid myFunction(string country = "Norway") {\n  cout << country << "\\n";\n}\n\nint main() {\n  myFunction("Sweden");\n  myFunction("India");\n  myFunction(); // Uses default value\n  myFunction("USA");\n  return 0;\n}`,
          result: "Sweden\nIndia\nNorway\nUSA"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Multiple Parameters" 
        },
        { 
          type: "paragraph", 
          text: "Inside the function, you can add as many parameters as you want:" 
        },
        {
          type: "code",
          filename: "multi_params.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nvoid myFunction(string fname, int age) {\n  cout << fname << " Refsnes. " << age << " years old. \\n";\n}\n\nint main() {\n  myFunction("Liam", 3);\n  myFunction("Jenny", 14);\n  myFunction("Anja", 30);\n  return 0;\n}`,
          result: "Liam Refsnes. 3 years old. \nJenny Refsnes. 14 years old. \nAnja Refsnes. 30 years old. \n"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Return Values" 
        },
        { 
          type: "paragraph", 
          text: "The void keyword indicates that the function should not return a value. If you want the function to return a value, you can use a data type (such as int, string, etc.) instead of void, and use the return keyword inside the function:" 
        },
        {
          type: "code",
          filename: "return_single.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint myFunction(int x) {\n  return 5 + x;\n}\n\nint main() {\n  cout << myFunction(3) << "\\n";\n  return 0;\n}`,
          result: "8"
        },
        { 
          type: "paragraph", 
          text: "This example returns the sum of a function with two parameters:" 
        },
        {
          type: "code",
          filename: "return_sum.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint myFunction(int x, int y) {\n  return x + y;\n}\n\nint main() {\n  cout << myFunction(5, 3) << "\\n";\n  return 0;\n}`,
          result: "8"
        },
        { 
          type: "paragraph", 
          text: "You can also store the result in a variable:" 
        },
        {
          type: "code",
          filename: "return_variable.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint myFunction(int x, int y) {\n  return x + y;\n}\n\nint main() {\n  int z = myFunction(5, 3);\n  cout << z << "\\n";\n  return 0;\n}`,
          result: "8"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Practical Example" 
        },
        { 
          type: "paragraph", 
          text: "Here is a simple and fun \"game example\" using a function with return to double a number five times:" 
        },
        {
          type: "code",
          filename: "double_game.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint doubleGame(int x) {\n  return x * 2;\n}\n\nint main() {\n  for (int i = 1; i <= 5; i++) {\n    cout << "Double of " << i << " is " << doubleGame(i) << "\\n";\n  }\n  return 0;\n}`,
          result: "Double of 1 is 2\nDouble of 2 is 4\nDouble of 3 is 6\nDouble of 4 is 8\nDouble of 5 is 10"
        }
      ]
    },
    {
      id: "cpp-functions-pass",
      title: "Passing Arguments",
      category: "C++ Functions",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Pass By Reference" 
        },
        { 
          type: "paragraph", 
          text: "When we pass parameters to a function, they are normally passed by value, meaning the function gets a copy of the argument. You can also pass a reference to the function using the & operator. This is useful when you need to change the value of the argument(s) directly inside the calling scope:" 
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Pass an integer by reference" 
        },
        {
          type: "code",
          filename: "pass_ref_int.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nvoid changeValue(int &num) {\n  num = 50;\n}\n\nint main() {\n  int value = 10;\n  changeValue(value);  // Call the function and change the value to 50\n  cout << value << "\\n"; \n  return 0;\n}`,
          result: "50"
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Pass two integers by reference (Swap Example)" 
        },
        {
          type: "code",
          filename: "pass_ref_swap.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nvoid swapNums(int &x, int &y) {\n  int z = x;\n  x = y;\n  y = z;\n}\n\nint main() {\n  int firstNum = 10;\n  int secondNum = 20;\n\n  cout << "Before swap: " << firstNum << ", " << secondNum << "\\n";\n  swapNums(firstNum, secondNum);\n  cout << "After swap: " << firstNum << ", " << secondNum << "\\n";\n  return 0;\n}`,
          result: "Before swap: 10, 20\nAfter swap: 20, 10"
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Pass a string by reference" 
        },
        {
          type: "code",
          filename: "pass_ref_string.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nvoid modifyStr(string &str) {\n  str += " World!";\n}\n\nint main() {\n  string greeting = "Hello";\n  modifyStr(greeting);\n  cout << greeting << "\\n";\n  return 0;\n}`,
          result: "Hello World!"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Pass Arrays as Function Parameters" 
        },
        { 
          type: "paragraph", 
          text: "You can also pass arrays to a function:" 
        },
        {
          type: "code",
          filename: "pass_array.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nvoid myFunction(int myNumbers[5]) {\n  for (int i = 0; i < 5; i++) {\n    cout << myNumbers[i] << "\\n";\n  }\n}\n\nint main() {\n  int myNumbers[5] = {10, 20, 30, 40, 50};\n  myFunction(myNumbers);\n  return 0;\n}`,
          result: "10\n20\n30\n40\n50"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Pass Structure to a Function" 
        },
        { 
          type: "paragraph", 
          text: "You can pass a structure to a function to work with grouped data:" 
        },
        {
          type: "code",
          filename: "pass_struct_val.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nstruct Car {\n  string brand;\n  int year;\n};\n\nvoid myFunction(Car c) {\n  cout << "Brand: " << c.brand << ", Year: " << c.year << "\\n";\n}\n\nint main() {\n  Car myCar = {"Toyota", 2020};\n  myFunction(myCar);\n  return 0;\n}`,
          result: "Brand: Toyota, Year: 2020"
        },
        { 
          type: "note", 
          text: "Note: Since the structure is passed by value in the example above, the function gets a copy of the structure. This means that the original data is not changed." 
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Pass Structure by Reference" 
        },
        { 
          type: "paragraph", 
          text: "You can also pass a structure by reference using &. This allows the function to modify the original data directly:" 
        },
        {
          type: "code",
          filename: "pass_struct_ref.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nstruct Car {\n  string brand;\n  int year;\n};\n\nvoid updateYear(Car &c) {\n  c.year++;\n}\n\nint main() {\n  Car myCar = {"Toyota", 2020};\n  updateYear(myCar);\n  cout << "The " << myCar.brand << " is now from year " << myCar.year << ".\\n";\n  return 0;\n}`,
          result: "The Toyota is now from year 2021."
        }
      ]
    },
    {
      id: "cpp-functions-overloading",
      title: "Function Overloading",
      category: "C++ Functions",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Function Overloading" 
        },
        { 
          type: "paragraph", 
          text: "Function overloading allows multiple functions to have the same name, as long as their parameters are different in type or number:" 
        },
        {
          type: "code",
          filename: "overload_signatures.cpp",
          code: `int myFunction(int x)\nfloat myFunction(float x)\ndouble myFunction(double x, double y)`
        },
        { 
          type: "paragraph", 
          text: "This lets you use the same function name for similar tasks." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Without Function Overloading" 
        },
        { 
          type: "paragraph", 
          text: "Consider the following example, which has two functions that add numbers of different types:" 
        },
        {
          type: "code",
          filename: "no_overload.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint plusFuncInt(int x, int y) {\n  return x + y;\n}\n\ndouble plusFuncDouble(double x, double y) {\n  return x + y;\n}\n\nint main() {\n  int myNum1 = plusFuncInt(8, 5);\n  double myNum2 = plusFuncDouble(4.3, 6.26);\n\n  cout << "Int: " << myNum1 << "\\n";\n  cout << "Double: " << myNum2 << "\\n";\n  return 0;\n}`,
          result: "Int: 13\nDouble: 10.56"
        },
        { 
          type: "paragraph", 
          text: "Problem: We had to create two different function names for the exact same calculation logic." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Using Function Overloading" 
        },
        { 
          type: "paragraph", 
          text: "Instead of defining two functions that do the same thing, it is better to overload one function. In the example below, we overload the plusFunc function to work for both int and double:" 
        },
        {
          type: "code",
          filename: "overload_type.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint plusFunc(int x, int y) {\n  return x + y;\n}\n\ndouble plusFunc(double x, double y) {\n  return x + y;\n}\n\nint main() {\n  int myNum1 = plusFunc(8, 5);\n  double myNum2 = plusFunc(4.3, 6.26);\n\n  cout << "Int: " << myNum1 << "\\n";\n  cout << "Double: " << myNum2 << "\\n";\n  return 0;\n}`,
          result: "Int: 13\nDouble: 10.56"
        },
        { 
          type: "note", 
          text: "Note: Multiple functions can have the same name as long as the number and/or type of parameters are different." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Function Overloading by Number of Parameters" 
        },
        { 
          type: "paragraph", 
          text: "In this example, we overload a function by using a different number of parameters:" 
        },
        {
          type: "code",
          filename: "overload_count.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint plusFunc(int x, int y) {\n  return x + y;\n}\n\nint plusFunc(int x, int y, int z) {\n  return x + y + z;\n}\n\nint main() {\n  int result1 = plusFunc(3, 7);\n  int result2 = plusFunc(1, 2, 3);\n\n  cout << "Sum of 2 numbers: " << result1 << "\\n";\n  cout << "Sum of 3 numbers: " << result2 << "\\n";\n  return 0;\n}`,
          result: "Sum of 2 numbers: 10\nSum of 3 numbers: 6"
        }
      ]
    },
    {
      id: "cpp-functions-scope",
      title: "Scope",
      category: "C++ Functions",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Local Scope" 
        },
        { 
          type: "paragraph", 
          text: "A variable created inside a function belongs to the local scope of that function, and can only be used inside that function:" 
        },
        {
          type: "code",
          filename: "local_scope.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nvoid myFunction() {\n  // Local variable that belongs to myFunction\n  int x = 5;\n\n  // Print the variable x\n  cout << x << "\\n";\n}\n\nint main() {\n  myFunction();\n  return 0;\n}`,
          result: "5"
        },
        { 
          type: "paragraph", 
          text: "A local variable cannot be used outside the function it belongs to. If you try to access it outside the function, a compiler error occurs:" 
        },
        {
          type: "code",
          filename: "local_scope_error.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nvoid myFunction() {\n  // Local variable that belongs to myFunction\n  int x = 5;\n}\n\nint main() {\n  myFunction();\n\n  // Print the variable x in the main function\n  // cout << x; // error: 'x' was not declared in this scope\n  return 0;\n}`
        },
        { 
          type: "heading", 
          level: 1, 
          text: "Global Scope" 
        },
        { 
          type: "paragraph", 
          text: "A variable created outside of a function is called a global variable and belongs to the global scope. Global variables are available from within any scope, global and local:" 
        },
        {
          type: "code",
          filename: "global_scope.cpp",
          code: `#include <iostream>\nusing namespace std;\n\n// Global variable x\nint x = 5;\n\nvoid myFunction() {\n  // We can use x here\n  cout << x << "\\n";\n}\n\nint main() {\n  myFunction();\n\n  // We can also use x here\n  cout << x << "\\n";\n  return 0;\n}`,
          result: "5\n5"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Naming Variables" 
        },
        { 
          type: "paragraph", 
          text: "If you operate with the same variable name inside and outside of a function, C++ will treat them as two separate variables: One available in the global scope (outside the function) and one available in the local scope (inside the function):" 
        },
        {
          type: "code",
          filename: "scope_shadowing.cpp",
          code: `#include <iostream>\nusing namespace std;\n\n// Global variable x\nint x = 5;\n\nvoid myFunction() {\n  // Local variable with the same name as the global variable (x)\n  int x = 22;\n  cout << x << "\\n"; // Refers to the local variable x\n}\n\nint main() {\n  myFunction();\n\n  cout << x << "\\n"; // Refers to the global variable x\n  return 0;\n}`,
          result: "22\n5"
        }
      ]
    },
    {
      id: "cpp-functions-recursion",
      title: "Recursion",
      category: "C++ Functions",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Recursion" 
        },
        { 
          type: "paragraph", 
          text: "Recursion is the technique of making a function call itself. This technique provides a way to break complicated problems down into simple problems which are easier to solve." 
        },
        { 
          type: "paragraph", 
          text: "Recursion may be a bit difficult to understand. The best way to figure out how it works is to experiment with it." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Recursion Example" 
        },
        { 
          type: "paragraph", 
          text: "Adding two numbers together is easy to do, but adding a range of numbers is more complicated. In the following example, recursion is used to add a range of numbers together by breaking it down into the simple task of adding two numbers:" 
        },
        {
          type: "code",
          filename: "recursion_sum.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint sum(int k) {\n  if (k > 0) {\n    return k + sum(k - 1);\n  } else {\n    return 0;\n  }\n}\n\nint main() {\n  int result = sum(10);\n  cout << result << "\\n";\n  return 0;\n}`,
          result: "55"
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Example Explained" 
        },
        { 
          type: "paragraph", 
          text: "When the sum() function is called, it adds parameter k to the sum of all numbers smaller than k and returns the result. When k becomes 0, the function just returns 0. When running, the program follows these steps:" 
        },
        {
          type: "list",
          items: [
            "10 + sum(9)",
            "10 + ( 9 + sum(8) )",
            "10 + ( 9 + ( 8 + sum(7) ) )",
            "...",
            "10 + 9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 + sum(0)",
            "10 + 9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 + 0"
          ]
        },
        { 
          type: "paragraph", 
          text: "Since the function does not call itself when k is 0, the program stops there and returns the result." 
        },
        { 
          type: "note", 
          text: "Caution: The developer should be very careful with recursion as it can be quite easy to slip into writing a function which never terminates, or one that uses excess amounts of memory or processor power. However, when written correctly recursion is a very efficient and elegant approach." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Countdown Recursion" 
        },
        { 
          type: "paragraph", 
          text: "This example demonstrates how to use recursion to create a countdown function:" 
        },
        {
          type: "code",
          filename: "recursion_countdown.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nvoid countdown(int n) {\n  if (n > 0) {\n    cout << n << " ";\n    countdown(n - 1);\n  }\n}\n\nint main() {\n  countdown(5);\n  cout << "\\n";\n  return 0;\n}`,
          result: "5 4 3 2 1 "
        }
      ]
    },
    {
      id: "cpp-functions-lambda",
      title: "Lambda Functions",
      category: "C++ Functions",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Lambda Functions" 
        },
        { 
          type: "paragraph", 
          text: "A lambda function is a small, anonymous function you can write directly in your code. It's useful when you need a quick function without naming it or declaring it separately." 
        },
        { 
          type: "paragraph", 
          text: "Think of it as a \"mini function on the fly.\"" 
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Syntax" 
        },
        {
          type: "code",
          filename: "Syntax",
          code: "[capture] (parameters) { code };"
        },
        { 
          type: "paragraph", 
          text: "Don't worry: We'll explain what [capture] means in advanced topics. For now, let's just use an empty pair of brackets." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Basic Lambda Example" 
        },
        { 
          type: "paragraph", 
          text: "Here, message holds a lambda function that prints a message to the screen:" 
        },
        {
          type: "code",
          filename: "basic_lambda.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  auto message = []() {\n    cout << "Hello World!\\n";\n  };\n\n  message();\n  return 0;\n}`,
          result: "Hello World!"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Lambda with Parameters" 
        },
        { 
          type: "paragraph", 
          text: "You can pass values into a lambda just like a regular function:" 
        },
        {
          type: "code",
          filename: "lambda_params.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  auto add = [](int a, int b) {\n    return a + b;\n  };\n\n  cout << add(3, 4) << "\\n";\n  return 0;\n}`,
          result: "7"
        }
      ]
    }
  ]
};
