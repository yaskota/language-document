export const syntaxData = {
  id: "cpp-syntax-section",
  title: "C++ Syntax",
  subsections: [
    {
      id: "cpp-syntax",
      title: "C++ Syntax",
      category: "C++ Syntax",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Syntax" 
        },
        { 
          type: "paragraph", 
          text: "Let's break up the following code to understand it better:" 
        },
        {
          type: "code",
          filename: "syntax_example.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello World!";\n  return 0;\n}`,
          result: "Hello World!"
        },
        {
          type: "heading",
          level: 2,
          text: "Example explained"
        },
        { 
          type: "paragraph", 
          text: "Line 1: #include <iostream> is a header file library that lets us work with input and output objects, such as cout (used in line 5). Header files add functionality to C++ programs." 
        },
        { 
          type: "paragraph", 
          text: "Line 2: using namespace std means that we can use names for objects and variables from the standard library." 
        },
        {
          type: "note",
          text: "Don't worry if you don't understand how #include <iostream> and using namespace std works. Just think of it as something that (almost) always appears in your program."
        },
        { 
          type: "paragraph", 
          text: "Line 3: A blank line. C++ ignores white space. But we use it to make the code more readable." 
        },
        { 
          type: "paragraph", 
          text: "Line 4: Another thing that always appear in a C++ program is int main(). This is called a function. Any code inside its curly brackets {} will be executed." 
        },
        { 
          type: "paragraph", 
          text: "Line 5: cout (pronounced \"see-out\") is an object used together with the insertion operator (<<) to output/print text. In our example, it will output \"Hello World!\"." 
        },
        {
          type: "note",
          text: "Note: C++ is case-sensitive: \"cout\" and \"Cout\" has different meaning."
        },
        {
          type: "note",
          text: "Note: Every C++ statement ends with a semicolon ;."
        },
        {
          type: "note",
          text: "Note: The body of int main() could also been written as:\nint main () { cout << \"Hello World! \"; return 0; }"
        },
        {
          type: "note",
          text: "Remember: The compiler ignores white spaces. However, multiple lines makes the code more readable."
        },
        { 
          type: "paragraph", 
          text: "Line 6: return 0; ends the main function." 
        },
        { 
          type: "paragraph", 
          text: "Line 7: Do not forget to add the closing curly bracket } to actually end the main function." 
        }
      ]
    },
    {
      id: "cpp-statements",
      title: "C++ Statements",
      category: "C++ Syntax",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Statements" 
        },
        { 
          type: "paragraph", 
          text: "A computer program is a list of \"instructions\" to be \"executed\" by a computer." 
        },
        { 
          type: "paragraph", 
          text: "In a programming language, these programming instructions are called statements." 
        },
        { 
          type: "paragraph", 
          text: "The following statement \"instructs\" the compiler to print the text \"Hello World\" to the screen:" 
        },
        {
          type: "code",
          filename: "statement_example.cpp",
          code: `cout << "Hello World!";`
        },
        { 
          type: "paragraph", 
          text: "It is important that you end the statement with a semicolon ;" 
        },
        { 
          type: "paragraph", 
          text: "If you forget the semicolon (;), an error will occur and the program will not run:" 
        },
        {
          type: "code",
          filename: "missing_semicolon.cpp",
          code: `cout << "Hello World!"`,
          result: `error: expected ';' before 'return'`
        },
        {
          type: "heading",
          level: 2,
          text: "Many Statements"
        },
        { 
          type: "paragraph", 
          text: "Most C++ programs contain many statements." 
        },
        { 
          type: "paragraph", 
          text: "The statements are executed, one by one, in the same order as they are written:" 
        },
        {
          type: "code",
          filename: "many_statements.cpp",
          code: `cout << "Hello World!";\ncout << "Have a good day!";\nreturn 0;`
        }
      ]
    }
  ]
};
