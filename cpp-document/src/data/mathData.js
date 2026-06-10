export const mathData = {
  id: "cpp-math-section",
  title: "C++ Math",
  subsections: [
    {
      id: "cpp-math",
      title: "C++ Math",
      category: "C++ Math",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Math" 
        },
        { 
          type: "paragraph", 
          text: "C++ has many functions that allows you to perform mathematical tasks on numbers." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Max and min" 
        },
        { 
          type: "paragraph", 
          text: "The max(x,y) function can be used to find the highest value of x and y:" 
        },
        {
          type: "code",
          filename: "max_min.cpp",
          code: `#include <iostream>\n#include <algorithm> // Needed for max/min in some compiler versions\nusing namespace std;\n\nint main() {\n  cout << max(5, 10) << "\\n"; // Outputs 10\n  cout << min(5, 10);        // Outputs 5\n  return 0;\n}`,
          result: "10\n5"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "C++ <cmath> Library" 
        },
        { 
          type: "paragraph", 
          text: "Other functions, such as sqrt (square root), round (rounds a number) and log (natural logarithm), can be found in the <cmath> header file:" 
        },
        {
          type: "code",
          filename: "cmath_example.cpp",
          code: `#include <iostream>\n#include <cmath>\nusing namespace std;\n\nint main() {\n  cout << sqrt(64) << "\\n";  // Outputs 8\n  cout << round(2.6) << "\\n"; // Outputs 3\n  cout << log(2) << "\\n";     // Outputs 0.693147\n  return 0;\n}`,
          result: "8\n3\n0.693147"
        }
      ]
    }
  ]
};
