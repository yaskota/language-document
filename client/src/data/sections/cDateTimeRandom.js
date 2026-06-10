export const cDateTimeRandomSection = {
  id: "date-time-random",
  title: "Date, Time & Random",
  topics: [
    {
      id: "date-time",
      title: "Time and Date",
      section: "Date, Time & Random",
      content: `In C, you can use the \`<time.h>\` header to work with dates and times. This library allows you to get the current time, format it, and perform calculations.

### Getting the Current Time
The \`time()\` function returns the current calendar time as a value of type \`time_t\`. 
To turn this into a human-readable string (e.g., "Mon Jun 24 10:15:00 2025"), pass its address to the \`ctime()\` function:
\`printf("Time: %s", ctime(&currentTime));\`

### Breaking Down the Time: struct tm
If you need individual fields (like year, month, or second), use the \`localtime()\` function to convert \`time_t\` to a pointer of type \`struct tm\`.
\`struct tm\` contains the following fields:
* \`tm_year\`: Years since 1900 (add 1900 to get the calendar year).
* \`tm_mon\`: Months since January (0-11, so add 1 for standard 1-12 calendar format).
* \`tm_mday\`: Day of the month (1-31).
* \`tm_hour\`, \`tm_min\`, \`tm_sec\`: Time components.

*Note: Since localtime() returns a pointer to a struct tm, you must access its members using the arrow operator (\`->\`).*

### Formatting Date and Time: strftime()
To customize the output format (like "DD-MM-YYYY HH:MM:SS"), use the \`strftime()\` function. It works similarly to \`printf()\` but formats time fields into a string buffer:
\`strftime(buffer, sizeof(buffer), "%d-%m-%Y %H:%M:%S", t);\``,
      codeSnippet: `#include <stdio.h>
#include <time.h>

int main() {
  // 1. Get current time and print ctime
  time_t currentTime = time(NULL);
  printf("Current raw time string: %s", ctime(&currentTime));

  // 2. Break down the time using localtime
  struct tm *t = localtime(&currentTime);
  printf("Year: %d\\n", t->tm_year + 1900);
  printf("Month: %d\\n", t->tm_mon + 1); // 0-indexed, so add 1
  printf("Day: %d\\n", t->tm_mday);
  printf("Hour: %d\\n", t->tm_hour);
  printf("Minute: %d\\n", t->tm_min);
  printf("Second: %d\\n\\n", t->tm_sec);

  // 3. Format date and time
  char buffer[100];
  strftime(buffer, sizeof(buffer), "%d-%m-%Y %H:%M:%S", t);
  printf("Formatted time: %s\\n", buffer);

  return 0;
}`,
      codeOutput: "Current raw time string: Mon Jun 24 10:15:00 2025\nYear: 2025\nMonth: 6\nDay: 24\nHour: 10\nMinute: 15\nSecond: 0\n\nFormatted time: 24-06-2025 10:15:00",
      quiz: {
        question: "Why do we add 1900 to the 'tm_year' member of struct tm when printing the year?",
        options: [
          "It represents the year since the epoch (1970).",
          "It is a placeholder for time zone offset.",
          "C's struct tm measures years starting from 1900.",
          "It converts the year to hexadecimal."
        ],
        correctAnswerIndex: 2,
        explanation: "By convention in C's time.h library, the tm_year field stores the number of years that have elapsed since the year 1900."
      }
    },
    {
      id: "random-numbers",
      title: "Random Numbers",
      section: "Date, Time & Random",
      content: `In C, you can generate pseudo-random integers using the \`rand()\` function from the \`<stdlib.h>\` library.

### Seeding: srand()
By default, \`rand()\` generates the exact same sequence of numbers every time the program runs. 
To generate different numbers on every run, you must seed the generator using the \`srand()\` function. Passing the current time (which changes constantly) as a seed is a common technique:
\`srand(time(NULL));\`
*Tip: Call srand() only once at the beginning of main(), never inside a loop.*

### Random Number in a Range
\`rand()\` returns an integer between 0 and \`RAND_MAX\`. Use the modulo operator (\`%\`) to scale this value down to a desired range.
* Range **0 to N-1**: \`rand() % N;\` (e.g. \`rand() % 10\` yields 0 to 9).
* Range **1 to N**: \`(rand() % N) + 1;\` (e.g., rolling a six-sided dice: \`(rand() % 6) + 1\`).`,
      codeSnippet: `#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main() {
  // Seed the random generator using time
  srand((unsigned int)time(NULL));

  // 1. Basic random numbers
  printf("Random 1: %d\\n", rand());
  printf("Random 2: %d\\n\\n", rand());

  // 2. Random number in range 0-9
  int x = rand() % 10;
  printf("Random (0..9): %d\\n\\n", x);

  // 3. Dice roll simulation (1-6)
  int dice1 = (rand() % 6) + 1;
  int dice2 = (rand() % 6) + 1;
  printf("You rolled %d and %d (total = %d)\\n", dice1, dice2, dice1 + dice2);

  return 0;
}`,
      codeOutput: "Random 1: 12435\nRandom 2: 9876\n\nRandom (0..9): 4\n\nYou rolled 5 and 3 (total = 8)",
      quiz: {
        question: "How do you generate a random integer in the range of 10 to 20 inclusive?",
        options: [
          "rand() % 10 + 10;",
          "rand() % 11 + 10;",
          "rand() % 20;",
          "rand() % 10 + 11;"
        ],
        correctAnswerIndex: 1,
        explanation: "rand() % 11 generates a number from 0 to 10. Adding 10 shifts the range up to 10 through 20 (inclusive)."
      }
    }
  ]
};
