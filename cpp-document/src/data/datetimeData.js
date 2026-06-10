export const datetimeData = {
  id: "cpp-datetime-section",
  title: "C++ Date/Time",
  subsections: [
    {
      id: "cpp-datetime-intro",
      title: "C++ Date and Time",
      category: "C++ Date/Time",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Date and Time" 
        },
        { 
          type: "paragraph", 
          text: "The <ctime> library allows us to work with dates and times. To use it, you must import the <ctime> header file:" 
        },
        {
          type: "code",
          filename: "datetime_include.cpp",
          code: `#include <ctime> // Import the ctime library`
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Display Current Date and Time" 
        },
        { 
          type: "paragraph", 
          text: "The <ctime> library has a variety of functions to measure dates and times. The time() function gives us a timestamp representing the current date and time. We can use the ctime() function to show the date and time that a timestamp represents:" 
        },
        {
          type: "code",
          filename: "display_date.cpp",
          code: `#include <iostream>\n#include <ctime>\nusing namespace std;\n\nint main() {\n  // Get the timestamp for the current date and time\n  time_t timestamp;\n  time(&timestamp);\n\n  // Display the date and time represented by the timestamp\n  cout << ctime(&timestamp);\n  return 0;\n}`,
          result: "Wed Jun 10 00:58:00 2026\n"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Two ways to use the time() function" 
        },
        { 
          type: "paragraph", 
          text: "The time() function writes a timestamp to the memory location given by the parameter, but it also returns the timestamp's value. An alternative way to use the time() function is to pass in a NULL pointer and use the return value instead:" 
        },
        {
          type: "code",
          filename: "time_null.cpp",
          code: `time_t timestamp = time(NULL);`
        }
      ]
    },
    {
      id: "cpp-datetime-types",
      title: "Date & Time Data Types",
      category: "C++ Date/Time",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Data Types" 
        },
        { 
          type: "paragraph", 
          text: "There are two different data types used to store the date and time: time_t for timestamps and struct tm for datetime structures." 
        },
        { 
          type: "paragraph", 
          text: "Timestamps represent a moment in time as a single number, which makes it easier for the computer to do calculations." 
        },
        { 
          type: "paragraph", 
          text: "Datetime structures are structures that represent different components of the date and time as members. This makes it easier for us to specify dates. Datetime structures have the following members:" 
        },
        {
          type: "table",
          headers: ["Member", "Description"],
          rows: [
            ["tm_sec", "The seconds within a minute"],
            ["tm_min", "The minutes within an hour"],
            ["tm_hour", "The hour within a day (from 0 to 23)"],
            ["tm_mday", "The day of the month"],
            ["tm_mon", "The month (from 0 to 11 starting with January)"],
            ["tm_year", "The number of years since 1900"],
            ["tm_wday", "The weekday (from 0 to 6 starting with Sunday)"],
            ["tm_yday", "The day of the year (from 0 to 365 with 0 being January 1)"],
            ["tm_isdst", "Positive when daylight saving time is in effect, zero when not in effect and negative when unknown"]
          ]
        },
        { 
          type: "note", 
          text: "Always keep in mind the way that date components are represented:\n\n1. Hours are represented in 24-hour format. 11pm would be represented as 23.\n2. The months go from 0 to 11. For example, December would be represented as 11 rather than 12.\n3. Years are represented relative to the year 1900. The year 2024 would be represented as 124 because 124 years have passed since 1900." 
        }
      ]
    },
    {
      id: "cpp-datetime-mktime",
      title: "Creating Timestamps",
      category: "C++ Date/Time",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Creating Timestamps" 
        },
        { 
          type: "paragraph", 
          text: "The time() function can only create a timestamp for the current date, but we can create a timestamp for any date by using the mktime() function. The mktime() function converts a datetime structure into a timestamp." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Example" 
        },
        { 
          type: "paragraph", 
          text: "Create a timestamp using the mktime() function:" 
        },
        {
          type: "code",
          filename: "mktime_example.cpp",
          code: `#include <iostream>\n#include <ctime>\nusing namespace std;\n\nint main() {\n  struct tm datetime;\n  time_t timestamp;\n\n  datetime.tm_year = 2023 - 1900; // Number of years since 1900\n  datetime.tm_mon = 12 - 1; // Number of months since January (December)\n  datetime.tm_mday = 17;\n  datetime.tm_hour = 12;\n  datetime.tm_min = 30;\n  datetime.tm_sec = 1;\n  // Daylight Savings must be specified\n  // -1 uses the computer's timezone setting\n  datetime.tm_isdst = -1;\n\n  timestamp = mktime(&datetime);\n\n  cout << ctime(&timestamp);\n  return 0;\n}`,
          result: "Sun Dec 17 12:30:01 2023\n"
        }
      ]
    }
  ]
};
