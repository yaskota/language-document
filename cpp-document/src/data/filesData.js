export const filesData = {
  id: "cpp-files-section",
  title: "C++ Files",
  subsections: [
    {
      id: "cpp-files-intro",
      title: "C++ Files",
      category: "C++ Files",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Files" 
        },
        { 
          type: "paragraph", 
          text: "The fstream library allows us to work with files. To use the fstream library, include both the standard <iostream> AND the <fstream> header file:" 
        },
        {
          type: "code",
          filename: "files_include.cpp",
          code: `#include <iostream>\n#include <fstream>`
        },
        { 
          type: "paragraph", 
          text: "There are three classes included in the fstream library, which are used to create, write or read files:" 
        },
        {
          type: "table",
          headers: ["Class", "Description"],
          rows: [
            ["ofstream", "Creates and writes to files"],
            ["ifstream", "Reads from files"],
            ["fstream", "A combination of ofstream and ifstream: creates, reads, and writes to files"]
          ]
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Create and Write To a File" 
        },
        { 
          type: "paragraph", 
          text: "To create a file, use either the ofstream or fstream class, and specify the name of the file. To write to the file, use the insertion operator (<<)." 
        },
        {
          type: "code",
          filename: "file_write.cpp",
          code: `#include <iostream>\n#include <fstream>\nusing namespace std;\n\nint main() {\n  // Create and open a text file\n  ofstream MyFile("filename.txt");\n\n  // Write to the file\n  MyFile << "Files can be tricky, but it is fun enough!\\n";\n\n  // Close the file\n  MyFile.close();\n  return 0;\n}`
        }
      ]
    }
  ]
};
