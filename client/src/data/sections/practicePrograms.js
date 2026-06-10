export const practiceProgramsSection = {
  id: "practice-programs",
  title: "Practice Programs",
  topics: [
    {
      id: "easy-programs",
      title: "Easy",
      section: "Practice Programs",
      content: `### Easy Practice: Leap Year & Odd/Even Programs
These simple programs strengthen your understanding of operations and conditional logic.

#### Leap Year Checker
A year is leap if it is divisible by 4, except for century years, which must also be divisible by 400.`,
      codeSnippet: `#include <stdio.h>

int main() {
    int year = 2024;
    
    if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) {
        printf("%d is a Leap Year!\\n", year);
    } else {
        printf("%d is not a Leap Year.\\n", year);
    }
    return 0;
}`,
      codeOutput: "2024 is a Leap Year!",
      quiz: {
        question: "Which operator checks if a number divides evenly by another?",
        options: [
          "Division (/) ",
          "Modulus (%)",
          "Multiplication (*)",
          "AND Operator (&&)"
        ],
        correctAnswerIndex: 1,
        explanation: "Checking divisibility means looking for a remainder of 0. The modulus operator (%) calculates remainder values."
      }
    },
    {
      id: "medium-programs",
      title: "Medium",
      section: "Practice Programs",
      content: `### Medium Practice: Fibonacci Sequences
Fibonacci numbers are numbers where each term is the sum of the preceding two terms (e.g. 0, 1, 1, 2, 3, 5, 8...).

Let's study generation of Fibonacci terms up to N iterations using standard iteration loops.`,
      codeSnippet: `#include <stdio.h>

int main() {
    int limit = 5, t1 = 0, t2 = 1, nextTerm;
    
    printf("Fibonacci Sequence: ");
    for (int i = 1; i <= limit; ++i) {
        printf("%d, ", t1);
        nextTerm = t1 + t2;
        t1 = t2;
        t2 = nextTerm;
    }
    printf("...\\n");
    return 0;
}`,
      codeOutput: "Fibonacci Sequence: 0, 1, 1, 2, 3, ...",
      quiz: {
        question: "What is the formula of the next term in the Fibonacci sequence?",
        options: [
          "F(n) = F(n-1) * F(n-2)",
          "F(n) = F(n-1) + F(n-2)",
          "F(n) = F(n-1) - F(n-2)",
          "F(n) = 2 * F(n-1)"
        ],
        correctAnswerIndex: 1,
        explanation: "Each new term is calculated simply as the sum of the two preceding terms in the series."
      }
    },
    {
      id: "hard-programs",
      title: "Hard",
      section: "Practice Programs",
      content: `### Hard Practice: Matrix Multiplications
Matrix multiplication takes elements of matrices and combines rows and columns through dot products.

Requires nested three-loop structures to iterate rows, columns, and indexes.`,
      codeSnippet: `#include <stdio.h>

int main() {
    // 2x2 matrix multiplication demonstration
    int a[2][2] = {{1, 2}, {3, 4}};
    int b[2][2] = {{2, 0}, {1, 2}};
    int result[2][2] = {0};
    
    // Matrix Multiplication Loops
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 2; j++) {
            for (int k = 0; k < 2; k++) {
                result[i][j] += a[i][k] * b[k][j];
            }
        }
    }
    
    printf("Result Matrix [0][0]: %d (Expected: 4)\\n", result[0][0]);
    printf("Result Matrix [1][1]: %d (Expected: 8)\\n", result[1][1]);
    return 0;
}`,
      codeOutput: "Result Matrix [0][0]: 4 (Expected: 4)\nResult Matrix [1][1]: 8 (Expected: 8)",
      quiz: {
        question: "How many nested loops are required to compute the multiplication of two 2D matrices?",
        options: [
          "One loop",
          "Two loops",
          "Three loops",
          "Four loops"
        ],
        correctAnswerIndex: 2,
        explanation: "Three nested loops are necessary: one loop for rows of matrix A, one loop for columns of matrix B, and a third loop to calculate the dot product of elements."
      }
    }
  ]
};
