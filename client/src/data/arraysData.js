export const arraysData = {
  id: "cpp-arrays-section",
  title: "C++ Arrays",
  subsections: [
    {
      id: "cpp-arrays-intro",
      title: "C++ Arrays",
      category: "C++ Arrays",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Arrays" 
        },
        { 
          type: "paragraph", 
          text: "Arrays are used to store multiple values in a single variable, instead of declaring separate variables for each value." 
        },
        { 
          type: "paragraph", 
          text: "To declare an array, define the variable type, specify the name of the array followed by square brackets and specify the number of elements it should store:" 
        },
        {
          type: "code",
          filename: "Syntax",
          code: "string cars[4];"
        },
        { 
          type: "paragraph", 
          text: "We have now declared a variable that holds an array of four strings. To insert values to it, we can use an array literal - place the values in a comma-separated list, inside curly braces:" 
        },
        {
          type: "code",
          filename: "array_literal.cpp",
          code: "string cars[4] = {\"Volvo\", \"BMW\", \"Ford\", \"Mazda\"};"
        },
        { 
          type: "paragraph", 
          text: "To create an array of three integers, you could write:" 
        },
        {
          type: "code",
          filename: "array_ints.cpp",
          code: "int myNum[3] = {10, 20, 30};"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Access the Elements of an Array" 
        },
        { 
          type: "paragraph", 
          text: "You access an array element by referring to the index number inside square brackets []." 
        },
        { 
          type: "paragraph", 
          text: "This statement accesses the value of the first element in cars:" 
        },
        {
          type: "code",
          filename: "array_access.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string cars[4] = {"Volvo", "BMW", "Ford", "Mazda"};\n  cout << cars[0] << "\\n";\n  return 0;\n}`,
          result: "Volvo"
        },
        { 
          type: "note", 
          text: "Note: Array indexes start with 0: [0] is the first element. [1] is the second element, etc." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Change an Array Element" 
        },
        { 
          type: "paragraph", 
          text: "To change the value of a specific element, refer to the index number:" 
        },
        {
          type: "code",
          filename: "array_modify.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string cars[4] = {"Volvo", "BMW", "Ford", "Mazda"};\n  cars[0] = "Opel";\n  cout << cars[0] << "\\n";\n  return 0;\n}`,
          result: "Opel"
        }
      ]
    },
    {
      id: "cpp-arrays-loop",
      title: "Loop Through Arrays",
      category: "C++ Arrays",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Loop Through an Array" 
        },
        { 
          type: "paragraph", 
          text: "You can loop through the array elements with the for loop." 
        },
        { 
          type: "paragraph", 
          text: "The following example outputs all elements in the cars array:" 
        },
        {
          type: "code",
          filename: "array_loop.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  // Create an array of strings\n  string cars[5] = {"Volvo", "BMW", "Ford", "Mazda", "Tesla"};\n\n  // Loop through strings\n  for (int i = 0; i < 5; i++) {\n    cout << cars[i] << "\\n";\n  }\n  return 0;\n}`,
          result: "Volvo\nBMW\nFord\nMazda\nTesla"
        },
        { 
          type: "paragraph", 
          text: "This example outputs the index of each element together with its value:" 
        },
        {
          type: "code",
          filename: "array_loop_index.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string cars[5] = {"Volvo", "BMW", "Ford", "Mazda", "Tesla"};\n  for (int i = 0; i < 5; i++) {\n    cout << i << " = " << cars[i] << "\\n";\n  }\n  return 0;\n}`,
          result: "0 = Volvo\n1 = BMW\n2 = Ford\n3 = Mazda\n4 = Tesla"
        },
        { 
          type: "paragraph", 
          text: "And this example shows how to loop through an array of integers:" 
        },
        {
          type: "code",
          filename: "array_loop_ints.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int myNumbers[5] = {10, 20, 30, 40, 50};\n  for (int i = 0; i < 5; i++) {\n    cout << myNumbers[i] << "\\n";\n  }\n  return 0;\n}`,
          result: "10\n20\n30\n40\n50"
        }
      ]
    },
    {
      id: "cpp-arrays-omit",
      title: "Omit Array Size / Vectors",
      category: "C++ Arrays",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Omit Array Size" 
        },
        { 
          type: "paragraph", 
          text: "In C++, you don't have to specify the size of the array. The compiler is smart enough to determine the size of the array based on the number of inserted values:" 
        },
        {
          type: "code",
          filename: "omit_size_syntax.cpp",
          code: "string cars[] = {\"Volvo\", \"BMW\", \"Ford\"}; // Three array elements"
        },
        { 
          type: "paragraph", 
          text: "The example above is equal to:" 
        },
        {
          type: "code",
          filename: "explicit_size_syntax.cpp",
          code: "string cars[3] = {\"Volvo\", \"BMW\", \"Ford\"}; // Also three array elements"
        },
        { 
          type: "paragraph", 
          text: "However, the last approach is considered as \"good practice\", because it will reduce the chance of errors in your program." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Omit Elements on Declaration" 
        },
        { 
          type: "paragraph", 
          text: "It is also possible to declare an array without specifying the elements on declaration, and add them later:" 
        },
        {
          type: "code",
          filename: "array_add_later.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string cars[5];\n  cars[0] = "Volvo";\n  cars[1] = "BMW";\n  cars[2] = "Ford";\n  cars[3] = "Mazda";\n  cars[4] = "Tesla";\n  cout << cars[0] << " " << cars[4] << "\\n";\n  return 0;\n}`,
          result: "Volvo Tesla"
        },
        { 
          type: "note", 
          text: "Note: The example above only works when you have specified the size of the array." 
        },
        { 
          type: "paragraph", 
          text: "If you don't specify the array size, an error occurs:" 
        },
        {
          type: "code",
          filename: "array_error_size.cpp",
          code: `string cars[];  // Array size is not specified\ncars[0] = "Volvo";\ncars[1] = "BMW";\n// error: array size missing in 'cars'`
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Fixed Size (Arrays) vs. Dynamic Size (Vectors)" 
        },
        { 
          type: "paragraph", 
          text: "You will often hear the terms \"fixed size\" and \"dynamic size\" when discussing arrays in C++." 
        },
        { 
          type: "paragraph", 
          text: "This is because the size of an array in C++ is fixed, meaning you cannot add or remove elements after it is created." 
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Arrays - Fixed Size Example" 
        },
        {
          type: "code",
          filename: "array_fixed_size.cpp",
          code: `// An array with 3 elements\nstring cars[3] = {"Volvo", "BMW", "Ford"};\n\n// Trying to add another element (a fourth element) to the cars array will result in an error\ncars[3] = "Tesla";`
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Vectors" 
        },
        { 
          type: "paragraph", 
          text: "For operations that require adding and removing array elements, C++ provides vectors, which are resizable arrays." 
        },
        { 
          type: "paragraph", 
          text: "The size of a vector is dynamic, meaning it can grow and shrink as needed." 
        },
        { 
          type: "paragraph", 
          text: "Vectors are found in the <vector> library, and they come with many useful functions to add, remove and modify elements:" 
        },
        {
          type: "code",
          filename: "vector_dynamic_size.cpp",
          code: `#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nint main() {\n  // A vector with 3 elements\n  vector<string> cars = {"Volvo", "BMW", "Ford"};\n\n  // Adding another element to the vector\n  cars.push_back("Tesla");\n\n  for (string car : cars) {\n    cout << car << " ";\n  }\n  cout << "\\n";\n  return 0;\n}`,
          result: "Volvo BMW Ford Tesla "
        }
      ]
    },
    {
      id: "cpp-arrays-size",
      title: "Get Array Size",
      category: "C++ Arrays",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Get the Size of an Array" 
        },
        { 
          type: "paragraph", 
          text: "To get the size of an array, you can use the sizeof() operator:" 
        },
        {
          type: "code",
          filename: "sizeof_array.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int myNumbers[5] = {10, 20, 30, 40, 50};\n  cout << sizeof(myNumbers) << "\\n";\n  return 0;\n}`,
          result: "20"
        },
        { 
          type: "paragraph", 
          text: "Why did the result show 20 instead of 5, when the array contains 5 elements?" 
        },
        { 
          type: "paragraph", 
          text: "It is because the sizeof() operator returns the size of a type in bytes." 
        },
        { 
          type: "paragraph", 
          text: "You learned from the Data Types chapter that an int type is usually 4 bytes, so from the example above, 4 x 5 (4 bytes x 5 elements) = 20 bytes." 
        },
        { 
          type: "paragraph", 
          text: "To find out how many elements an array has, you have to divide the size of the array by the size of the first element in the array:" 
        },
        {
          type: "code",
          filename: "array_length.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nint main() {\n  int myNumbers[5] = {10, 20, 30, 40, 50};\n  int getArrayLength = sizeof(myNumbers) / sizeof(myNumbers[0]);\n  cout << getArrayLength << "\\n";\n  return 0;\n}`,
          result: "5"
        }
      ]
    },
    {
      id: "cpp-arrays-multi",
      title: "Multi-Dimensional Arrays",
      category: "C++ Arrays",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Multi-Dimensional Arrays" 
        },
        { 
          type: "paragraph", 
          text: "A multi-dimensional array is an array of arrays." 
        },
        { 
          type: "paragraph", 
          text: "To declare a multi-dimensional array, define the variable type, specify the name of the array followed by square brackets which specify how many elements the main array has, followed by another set of square brackets which indicates how many elements the sub-arrays have:" 
        },
        {
          type: "code",
          filename: "Syntax",
          code: "string letters[2][4];"
        },
        { 
          type: "paragraph", 
          text: "As with ordinary arrays, you can insert values with an array literal - a comma-separated list inside curly braces. In a multi-dimensional array, each element in an array literal is another array literal." 
        },
        {
          type: "code",
          filename: "multidimensional_init.cpp",
          code: `string letters[2][4] = {\n  { "A", "B", "C", "D" },\n  { "E", "F", "G", "H" }\n};`
        },
        { 
          type: "paragraph", 
          text: "Each set of square brackets in an array declaration adds another dimension to an array. An array like the one above is said to have two dimensions." 
        },
        { 
          type: "paragraph", 
          text: "Arrays can have any number of dimensions. The more dimensions an array has, the more complex the code becomes. The following array has three dimensions:" 
        },
        {
          type: "code",
          filename: "threedimensional_init.cpp",
          code: `string letters[2][2][2] = {\n  {\n    { "A", "B" },\n    { "C", "D" }\n  },\n  {\n    { "E", "F" },\n    { "G", "H" }\n  }\n};`
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Access the Elements of a Multi-Dimensional Array" 
        },
        { 
          type: "paragraph", 
          text: "To access an element of a multi-dimensional array, specify an index number in each of the array's dimensions." 
        },
        { 
          type: "paragraph", 
          text: "This statement accesses the value of the element in the first row (0) and third column (2) of the letters array." 
        },
        {
          type: "code",
          filename: "multidimensional_access.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string letters[2][4] = {\n    { "A", "B", "C", "D" },\n    { "E", "F", "G", "H" }\n  };\n  cout << letters[0][2] << "\\n"; // Outputs C\n  return 0;\n}`,
          result: "C"
        },
        { 
          type: "note", 
          text: "Remember that: Array indexes start with 0: [0] is the first element. [1] is the second element, etc." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Change Elements in a Multi-Dimensional Array" 
        },
        { 
          type: "paragraph", 
          text: "To change the value of an element, refer to the index number of the element in each of the dimensions:" 
        },
        {
          type: "code",
          filename: "multidimensional_modify.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string letters[2][4] = {\n    { "A", "B", "C", "D" },\n    { "E", "F", "G", "H" }\n  };\n  letters[0][0] = "Z";\n  cout << letters[0][0] << "\\n"; // Now outputs "Z" instead of "A"\n  return 0;\n}`,
          result: "Z"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Loop Through a Multi-Dimensional Array" 
        },
        { 
          type: "paragraph", 
          text: "To loop through a multi-dimensional array, you need one loop for each of the array's dimensions." 
        },
        { 
          type: "paragraph", 
          text: "The following example outputs all elements in the letters array:" 
        },
        {
          type: "code",
          filename: "multidimensional_loop.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string letters[2][4] = {\n    { "A", "B", "C", "D" },\n    { "E", "F", "G", "H" }\n  };\n\n  for (int i = 0; i < 2; i++) {\n    for (int j = 0; j < 4; j++) {\n      cout << letters[i][j] << "\\n";\n    }\n  }\n  return 0;\n}`,
          result: "A\nB\nC\nD\nE\nF\nG\nH"
        }
      ]
    }
  ]
};
