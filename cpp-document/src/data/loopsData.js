export const loopsData = {
  id: "cpp-loops-section",
  title: "C++ Loops",
  subsections: [
    {
      id: "cpp-while-loop",
      title: "C++ While Loop",
      category: "C++ Loops",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Loops" 
        },
        { 
          type: "paragraph", 
          text: "Loops can execute a block of code as long as a specified condition is reached." 
        },
        { 
          type: "paragraph", 
          text: "Loops are handy because they save time, reduce errors, and they make code more readable." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "C++ While Loop" 
        },
        { 
          type: "paragraph", 
          text: "The while loop loops through a block of code as long as a specified condition is true:" 
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Syntax" 
        },
        {
          type: "code",
          filename: "Syntax",
          code: `while (condition) {\n  // code block to be executed\n}`
        },
        { 
          type: "paragraph", 
          text: "In the example below, the code in the loop will run, over and over again, as long as a variable (i) is less than 5:" 
        },
        {
          type: "code",
          filename: "while_loop.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int i = 0;\n  while (i < 5) {\n    cout << i << "\\n";\n    i++;\n  }\n  return 0;\n}`,
          result: "0\n1\n2\n3\n4"
        },
        { 
          type: "note", 
          text: "Note: Do not forget to increase the variable used in the condition (i++), otherwise the loop will never end!" 
        },
        { 
          type: "paragraph", 
          text: "Do you wonder why we use the letter i as a variable name? It's a counter variable and a common choice in simple loops because it's short, traditional, and stands for 'index' or 'iterator'." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Countdown Example" 
        },
        { 
          type: "paragraph", 
          text: "This example counts down from 3 to 1 and then displays \"Happy New Year!!\" at the end:" 
        },
        {
          type: "code",
          filename: "countdown.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int countdown = 3;\n  while (countdown > 0) {\n    cout << countdown << "\\n";\n    countdown--;\n  }\n  cout << "Happy New Year!!\\n";\n  return 0;\n}`,
          result: "3\n2\n1\nHappy New Year!!"
        }
      ]
    },
    {
      id: "cpp-do-while-loop",
      title: "C++ Do/While Loop",
      category: "C++ Loops",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "The Do/While Loop" 
        },
        { 
          type: "paragraph", 
          text: "The do/while loop is a variant of the while loop. This loop will execute the code block once, before checking if the condition is true. Then it will repeat the loop as long as the condition is true." 
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Syntax" 
        },
        {
          type: "code",
          filename: "Syntax",
          code: `do {\n  // code block to be executed\n}\nwhile (condition);`
        },
        { 
          type: "note", 
          text: "Note: The semicolon ; after the while condition is required!" 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Do/While Example" 
        },
        { 
          type: "paragraph", 
          text: "The example below uses a do/while loop. The loop will always be executed at least once, even if the condition is false, because the code block is executed before the condition is tested." 
        },
        {
          type: "code",
          filename: "do_while.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int i = 0;\n  do {\n    cout << i << "\\n";\n    i++;\n  }\n  while (i < 5);\n  return 0;\n}`,
          result: "0\n1\n2\n3\n4"
        },
        { 
          type: "note", 
          text: "Do not forget to increase the variable used in the condition (i++), otherwise the loop will never end!" 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Condition is False from the Start" 
        },
        { 
          type: "paragraph", 
          text: "In the example above, the condition i < 5 was true at the beginning, so the loop executed multiple times. But what if the condition is false right from the start?" 
        },
        { 
          type: "paragraph", 
          text: "In the example below, the variable i starts at 10, so the condition i < 5 is false immediately - yet the do/while loop still runs once:" 
        },
        {
          type: "code",
          filename: "do_while_false.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int i = 10;\n  do {\n    cout << "i is " << i << "\\n";\n    i++;\n  } while (i < 5);\n  return 0;\n}`,
          result: "i is 10"
        }
      ]
    },
    {
      id: "cpp-for-loop",
      title: "C++ For Loop",
      category: "C++ Loops",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ For Loop" 
        },
        { 
          type: "paragraph", 
          text: "When you know exactly how many times you want to loop through a block of code, use the for loop instead of a while loop:" 
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Syntax" 
        },
        {
          type: "code",
          filename: "Syntax",
          code: `for (statement 1; statement 2; statement 3) {\n  // code block to be executed\n}`
        },
        { 
          type: "paragraph", 
          text: "Statement 1 is executed (one time) before the execution of the code block." 
        },
        { 
          type: "paragraph", 
          text: "Statement 2 defines the condition for executing the code block." 
        },
        { 
          type: "paragraph", 
          text: "Statement 3 is executed (every time) after the code block has been executed." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Print Numbers" 
        },
        { 
          type: "paragraph", 
          text: "The example below will print the numbers 0 to 4:" 
        },
        {
          type: "code",
          filename: "for_print.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  for (int i = 0; i < 5; i++) {\n    cout << i << "\\n";\n  }\n  return 0;\n}`,
          result: "0\n1\n2\n3\n4"
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Example explained" 
        },
        {
          type: "list",
          items: [
            "Statement 1 sets a variable before the loop starts: int i = 0",
            "Statement 2 defines the condition for the loop to run: i < 5. If the condition is true, the loop will start over again, if it is false, the loop will end.",
            "Statement 3 increases a value each time the code block in the loop has been executed: i++"
          ]
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Print Even Numbers" 
        },
        { 
          type: "paragraph", 
          text: "This example prints even values between 0 and 10:" 
        },
        {
          type: "code",
          filename: "for_print_even.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  for (int i = 0; i <= 10; i = i + 2) {\n    cout << i << "\\n";\n  }\n  return 0;\n}`,
          result: "0\n2\n4\n6\n8\n10"
        }
      ]
    },
    {
      id: "cpp-nested-loops",
      title: "Nested Loops",
      category: "C++ Loops",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Nested Loops" 
        },
        { 
          type: "paragraph", 
          text: "It is also possible to place a loop inside another loop. This is called a nested loop." 
        },
        { 
          type: "paragraph", 
          text: "The \"inner loop\" will be executed one time for each iteration of the \"outer loop\":" 
        },
        {
          type: "code",
          filename: "nested_loops.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  // Outer loop\n  for (int i = 1; i <= 2; ++i) {\n    cout << "Outer: " << i << "\\n"; // Executes 2 times\n\n    // Inner loop\n    for (int j = 1; j <= 3; ++j) {\n      cout << " Inner: " << j << "\\n"; // Executes 6 times (2 * 3)\n    }\n  }\n  return 0;\n}`,
          result: "Outer: 1\n Inner: 1\n Inner: 2\n Inner: 3\nOuter: 2\n Inner: 1\n Inner: 2\n Inner: 3"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Multiplication Table Example" 
        },
        { 
          type: "paragraph", 
          text: "This example uses nested loops to print a simple multiplication table (1 to 3):" 
        },
        {
          type: "code",
          filename: "multiplication_table.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= 3; j++) {\n      cout << i * j << " ";\n    }\n    cout << "\\n";\n  }\n  return 0;\n}`,
          result: "1 2 3 \n2 4 6 \n3 6 9 \n"
        }
      ]
    },
    {
      id: "cpp-foreach-loop",
      title: "The foreach Loop",
      category: "C++ Loops",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "The foreach Loop" 
        },
        { 
          type: "paragraph", 
          text: "There is also a \"for-each loop\" (also known as ranged-based for loop), which is used to loop through elements in an array (or other data structures):" 
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Syntax" 
        },
        {
          type: "code",
          filename: "Syntax",
          code: `for (type variableName : arrayName) {\n  // code block to be executed\n}`
        },
        { 
          type: "paragraph", 
          text: "The following example outputs all elements in an array, using a \"for-each loop\":" 
        },
        {
          type: "code",
          filename: "foreach_array.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int myNumbers[5] = {10, 20, 30, 40, 50};\n  for (int num : myNumbers) {\n    cout << num << "\\n";\n  }\n  return 0;\n}`,
          result: "10\n20\n30\n40\n50"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Loop Through a String" 
        },
        { 
          type: "paragraph", 
          text: "You can also use a for-each loop to loop through characters in a string:" 
        },
        {
          type: "code",
          filename: "foreach_string.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string word = "Hello";\n  for (char c : word) {\n    cout << c << "\\n";\n  }\n  return 0;\n}`,
          result: "H\ne\nl\nl\no"
        }
      ]
    },
    {
      id: "cpp-break-continue",
      title: "C++ Break and Continue",
      category: "C++ Loops",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Break and Continue" 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "C++ Break" 
        },
        { 
          type: "paragraph", 
          text: "You have already seen the break statement used in an earlier chapter of this tutorial. It was used to \"jump out\" of a switch statement." 
        },
        { 
          type: "paragraph", 
          text: "The break statement can also be used to jump out of a loop." 
        },
        { 
          type: "paragraph", 
          text: "This example jumps out of the loop when i is equal to 4:" 
        },
        {
          type: "code",
          filename: "break_loop.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  for (int i = 0; i < 10; i++) {\n    if (i == 4) {\n      break;\n    }\n    cout << i << "\\n";\n  }\n  return 0;\n}`,
          result: "0\n1\n2\n3"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "C++ Continue" 
        },
        { 
          type: "paragraph", 
          text: "The continue statement breaks one iteration (in the loop), if a specified condition occurs, and continues with the next iteration in the loop." 
        },
        { 
          type: "paragraph", 
          text: "This example skips the value of 4:" 
        },
        {
          type: "code",
          filename: "continue_loop.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  for (int i = 0; i < 10; i++) {\n    if (i == 4) {\n      continue;\n    }\n    cout << i << "\\n";\n  }\n  return 0;\n}`,
          result: "0\n1\n2\n3\n5\n6\n7\n8\n9"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Break and Continue in While Loop" 
        },
        { 
          type: "paragraph", 
          text: "You can also use break and continue in while loops:" 
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Break Example" 
        },
        {
          type: "code",
          filename: "break_while.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int i = 0;\n  while (i < 10) {\n    cout << i << "\\n";\n    i++;\n    if (i == 4) {\n      break;\n    }\n  }\n  return 0;\n}`,
          result: "0\n1\n2\n3"
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Continue Example" 
        },
        {
          type: "code",
          filename: "continue_while.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int i = 0;\n  while (i < 10) {\n    if (i == 4) {\n      i++;\n      continue;\n    }\n    cout << i << "\\n";\n    i++;\n  }\n  return 0;\n}`,
          result: "0\n1\n2\n3\n5\n6\n7\n8\n9"
        }
      ]
    }
  ]
};
