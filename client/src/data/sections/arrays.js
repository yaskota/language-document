export const arraysSection = {
  id: "arrays",
  title: "Arrays",
  topics: [
    {
      id: "1d-array",
      title: "1D Array",
      section: "Arrays",
      content: `Arrays are used to store multiple values in a single variable, instead of declaring separate variables for each value.

To create an array, define the data type (like \`int\`) and specify the name of the array followed by square brackets \`[]\`.

To insert values, use a comma-separated list inside curly braces, and make sure all values are of the same data type:
\`int myNumbers[] = {25, 50, 75, 100};\`

### Access the Elements of an Array
To access an array element, refer to its index number. Array indexes start with 0: \`[0]\` is the first element, \`[1]\` is the second element, etc.

### Change an Array Element
To change the value of a specific element, refer to its index number:
\`myNumbers[0] = 33;\`

### Set Array Size
Another common way to create arrays is to specify the size of the array, and add elements later:
\`int myNumbers[4]; // Declare array of 4 integers\`

Using this method, you should know the number of array elements in advance, in order for the program to allocate enough memory. You cannot change the size of the array after creation.

### Avoid Mixing Data Types
It is important to note that all elements in an array must be of the same data type. You cannot mix different types of values (like integers and floats) in the same array.

### Get Array Size
To get the size of an array in bytes, you can use the \`sizeof\` operator. 

For example, an \`int\` type is usually 4 bytes, so an array with 5 elements occupies 20 bytes (\`4 bytes * 5 elements\`).

### Get the Number of Elements
To find out how many elements an array has, divide the total size of the array by the size of one element:
\`int length = sizeof(myNumbers) / sizeof(myNumbers[0]);\`

This formula works for arrays of any type and size.

### Loop Through an Array
You can use a \`for\` loop to go through the elements of an array. Combining the loop with the \`sizeof\` division formula is more flexible and works for arrays of any size.`,
      codeSnippet: `#include <stdio.h>

int main() {
  // Example 1: Creating and accessing elements
  int myNumbers[] = {25, 50, 75, 100};
  printf("First element: %d\\n", myNumbers[0]);

  // Example 2: Modifying an element
  myNumbers[0] = 33;
  printf("Modified first element: %d\\n", myNumbers[0]);

  // Example 3: Declare size first
  int arr[3];
  arr[0] = 10;
  arr[1] = 20;
  arr[2] = 30;
  printf("arr[1]: %d\\n", arr[1]);

  // Example 4: Getting array length
  int arrSize = sizeof(myNumbers);
  int elementSize = sizeof(myNumbers[0]);
  int length = arrSize / elementSize;
  printf("Array size in bytes: %d, length: %d\\n", arrSize, length);

  // Example 5: Loop through array
  printf("Looping through elements:\\n");
  int i;
  for (i = 0; i < length; i++) {
    printf("Index %d: %d\\n", i, myNumbers[i]);
  }
  return 0;
}`,
      codeOutput: "First element: 25\nModified first element: 33\narr[1]: 20\nArray size in bytes: 16, length: 4\nLooping through elements:\nIndex 0: 33\nIndex 1: 50\nIndex 2: 75\nIndex 3: 100",
      quiz: {
        question: "Which of the following expressions calculates the actual number of elements (length) in an array named 'arr'?",
        options: [
          "sizeof(arr)",
          "sizeof(arr) / sizeof(arr[0])",
          "sizeof(arr[0])",
          "sizeof(arr) * sizeof(arr[0])"
        ],
        correctAnswerIndex: 1,
        explanation: "Dividing the total size in bytes of the array by the size in bytes of a single element (arr[0]) evaluates to the exact number of elements stored."
      }
    },
    {
      id: "2d-array",
      title: "2D Array",
      section: "Arrays",
      content: `If you want to store data in a tabular form, like a table with rows and columns, you need to use multidimensional arrays.

A multidimensional array is basically an array of arrays. Arrays can have any number of dimensions, but two-dimensional arrays (2D) are the most common.

### Two-Dimensional Arrays
A 2D array is also known as a matrix (a table of rows and columns). To create a 2D array of integers:
\`int matrix[2][3] = { {1, 4, 2}, {3, 6, 8} };\`

The first dimension represents the number of rows \`[2]\`, while the second dimension represents the number of columns \`[3]\`.

### Access the Elements of a 2D Array
To access an element of a two-dimensional array, specify the index number of both the row and column:
\`matrix[0][2] // Accesses row 0, column 2\`

### Change Elements in a 2D Array
To change the value of an element, refer to the index number of the element in each of the dimensions:
\`matrix[0][0] = 9; // Changes first element to 9\`

### Loop Through a 2D Array
To loop through a multi-dimensional array, you need one loop for each of the array's dimensions (nested loops).

### Three-Dimensional Arrays
You can also declare arrays with more than two dimensions:
\`int example[2][4][3];\`
This creates a 3D array with 2 blocks, 4 rows per block, and 3 columns per row.

### When to Use Multidimensional Arrays
Multidimensional arrays are useful when your data is arranged in rows and columns, like a table, grid, or matrix.
* **2D arrays** (like \`int scores[3][4]\`) are great for storing scores, game boards, or spreadsheets.
* **3D arrays** (like \`int cube[2][3][4]\`) represent more complex structures like a set of tables or levels in a game.`,
      codeSnippet: `#include <stdio.h>

int main() {
  // Example 1: Declare, access, modify 2D array
  int matrix[2][3] = { {1, 4, 2}, {3, 6, 8} };
  printf("Original [0][2]: %d\\n", matrix[0][2]);

  matrix[0][0] = 9;
  printf("Modified [0][0]: %d\\n", matrix[0][0]);

  // Example 2: Nested loop output
  printf("\\nTabular output:\\n");
  int i, j;
  for (i = 0; i < 2; i++) {
    for (j = 0; j < 3; j++) {
      printf("%d ", matrix[i][j]);
    }
    printf("\\n");
  }

  // Example 3: 3D Array visualization
  int test3D[2][2][2] = {
    { {1, 2}, {3, 4} },
    { {5, 6}, {7, 8} }
  };
  printf("\\n3D Array [1][0][1]: %d\\n", test3D[1][0][1]);
  return 0;
}`,
      codeOutput: "Original [0][2]: 2\nModified [0][0]: 9\n\nTabular output:\n9 4 2 \n3 6 8 \n\n3D Array [1][0][1]: 6",
      quiz: {
        question: "How many total elements can be stored in the array declared as 'int myGrid[3][2][4]'?",
        options: [
          "9 elements",
          "24 elements",
          "14 elements",
          "6 elements"
        ],
        correctAnswerIndex: 1,
        explanation: "The total elements in a multidimensional array is the product of all its dimensions. 3 * 2 * 4 = 24 elements."
      }
    },
    {
      id: "array-operations",
      title: "Array Operations",
      section: "Arrays",
      content: `Standard operations on arrays include insertion, deletion, searching (Linear Search, Binary Search), and sorting (Bubble Sort, Selection Sort).

Because array sizes are fixed, operations like insertion or deletion require shifting elements manually.`,
      codeSnippet: `#include <stdio.h>

int main() {
    int arr[5] = {10, 20, 30, 40, 50};
    int searchKey = 30;
    int foundIndex = -1;
    
    // Linear Search Operation
    for (int i = 0; i < 5; i++) {
        if (arr[i] == searchKey) {
            foundIndex = i;
            break;
        }
    }
    printf("Element %d found at index %d\\n", searchKey, foundIndex);
    return 0;
}`,
      codeOutput: "Element 30 found at index 2",
      quiz: {
        question: "Why does inserting an element at index 0 of an array of size N require O(N) operations?",
        options: [
          "We have to search for the element.",
          "All existing elements must be shifted one position to the right.",
          "Array memory needs to be reallocated first.",
          "C doesn't allow index 0 insertion."
        ],
        correctAnswerIndex: 1,
        explanation: "To free up index 0, we must copy and shift every single existing element in the array one index to the right, which takes linear time."
      }
    }
  ]
};
