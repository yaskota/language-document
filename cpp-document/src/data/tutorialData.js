export const tutorialData = {
  id: "cpp-tutorial-section",
  title: "C++ Tutorial",
  subsections: [
    {
      id: "cpp-intro",
      title: "C++ Intro",
      category: "C++ Tutorial",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "What is C++?" 
        },
        { 
          type: "paragraph", 
          text: "C++ is a cross-platform language that can be used to create high-performance applications." 
        },
        { 
          type: "paragraph", 
          text: "C++ was developed by Bjarne Stroustrup, as an extension to the C language." 
        },
        { 
          type: "paragraph", 
          text: "C++ gives programmers a high level of control over system resources and memory." 
        },
        { 
          type: "paragraph", 
          text: "The language was updated 5 major times in 2011, 2014, 2017, 2020, and 2023 to C++11, C++14, C++17, C++20, and C++23." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Why Use C++" 
        },
        { 
          type: "paragraph", 
          text: "C++ is one of the world's most popular programming languages." 
        },
        { 
          type: "paragraph", 
          text: "C++ can be found in today's operating systems, Graphical User Interfaces, and embedded systems." 
        },
        { 
          type: "paragraph", 
          text: "C++ is an object-oriented programming language which gives a clear structure to programs and allows code to be reused, lowering development costs." 
        },
        { 
          type: "paragraph", 
          text: "C++ is portable and can be used to develop applications that can be adapted to multiple platforms." 
        },
        { 
          type: "paragraph", 
          text: "C++ is fun and easy to learn!" 
        },
        { 
          type: "paragraph", 
          text: "As C++ is close to C, C# and Java, it makes it easy for programmers to switch to C++ or vice versa." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Difference between C and C++" 
        },
        { 
          type: "paragraph", 
          text: "C++ was developed as an extension of C, and both languages have almost the same syntax." 
        },
        { 
          type: "paragraph", 
          text: "The main difference between C and C++ is that C++ supports classes and objects, while C does not." 
        }
      ]
    },
    {
      id: "cpp-get-started",
      title: "C++ Get Started",
      category: "C++ Tutorial",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Get Started With C++" 
        },
        { 
          type: "paragraph", 
          text: "At W3Schools, you can try C++ without installing anything." 
        },
        { 
          type: "paragraph", 
          text: "Our Online C++ Editor runs directly in your browser, and shows both the code and the result:" 
        },
        {
          type: "code",
          filename: "main.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello World!";\n  return 0;\n}`,
          result: "Hello World!"
        },
        { 
          type: "paragraph", 
          text: "This editor will be used in the entire tutorial to demonstrate the different aspects of C++." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Install C++" 
        },
        { 
          type: "paragraph", 
          text: "If you want to run C++ on your own computer, you need two things:" 
        },
        {
          type: "list",
          items: [
            "A text editor, like Notepad, to write C++ code",
            "A compiler, like GCC, to translate the C++ code into a language that the computer will understand"
          ]
        },
        { 
          type: "paragraph", 
          text: "There are many text editors and compilers to choose from. In the next steps, we will show you how to use an IDE that includes both." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Install C++ IDE" 
        },
        { 
          type: "paragraph", 
          text: "An IDE (Integrated Development Environment) is used to edit AND compile the code." 
        },
        { 
          type: "paragraph", 
          text: "Popular IDE's include Code::Blocks, Eclipse, and Visual Studio. These are all free, and they can be used to both edit and debug C++ code." 
        },
        {
          type: "note",
          text: "Note: Web-based IDE's can work as well, but functionality is limited."
        },
        { 
          type: "paragraph", 
          text: "We will use Code::Blocks in our tutorial, which we believe is a good place to start." 
        },
        { 
          type: "paragraph", 
          text: "You can find the latest version of Codeblocks at http://www.codeblocks.org/. Download the mingw-setup.exe file, which will install the text editor with a compiler." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "C++ Quickstart" 
        },
        { 
          type: "paragraph", 
          text: "Let's create our first C++ file." 
        },
        { 
          type: "paragraph", 
          text: "Open Codeblocks and go to File > New > Empty File." 
        },
        { 
          type: "paragraph", 
          text: "Write the following C++ code and save the file as myfirstprogram.cpp (File > Save File as):" 
        },
        {
          type: "code",
          filename: "myfirstprogram.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello World!";\n  return 0;\n}`,
          result: "Hello World!"
        }
      ]
    }
  ]
};
