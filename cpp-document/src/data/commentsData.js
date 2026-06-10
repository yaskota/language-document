export const commentsData = {
  id: "cpp-comments-section",
  title: "C++ Comments",
  subsections: [
    {
      id: "cpp-comments",
      title: "C++ Comments",
      category: "C++ Comments",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Comments" 
        },
        { 
          type: "paragraph", 
          text: "Comments can be used to explain C++ code, and to make it more readable. It can also be used to prevent execution when testing alternative code. Comments can be singled-lined or multi-lined." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Single-line Comments" 
        },
        { 
          type: "paragraph", 
          text: "Single-line comments start with two forward slashes (//)." 
        },
        { 
          type: "paragraph", 
          text: "Any text between // and the end of the line is ignored by the compiler (will not be executed)." 
        },
        { 
          type: "paragraph", 
          text: "This example uses a single-line comment before a line of code:" 
        },
        {
          type: "code",
          filename: "comment_before.cpp",
          code: `// This is a comment\ncout << "Hello World!";`
        },
        { 
          type: "paragraph", 
          text: "This example uses a single-line comment at the end of a line of code:" 
        },
        {
          type: "code",
          filename: "comment_at_end.cpp",
          code: `cout << "Hello World!"; // This is a comment`
        },
        { 
          type: "heading", 
          level: 2, 
          text: "C++ Multi-line Comments" 
        },
        { 
          type: "paragraph", 
          text: "Multi-line comments start with /* and ends with */." 
        },
        { 
          type: "paragraph", 
          text: "Any text between /* and */ will be ignored by the compiler:" 
        },
        {
          type: "code",
          filename: "multiline_example.cpp",
          code: `/* The code below will print the words Hello World!\nto the screen, and it is amazing */\ncout << "Hello World!";`
        }
      ]
    }
  ]
};
