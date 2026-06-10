export const fixedWidthIntegersSection = {
  id: "fixed-width-integers",
  title: "Fixed-Width Integers",
  topics: [
    {
      id: "fixed-width-integers-basics",
      title: "Fixed-Width Integers",
      section: "Fixed-Width Integers",
      content: `In C, the size of basic types like \`int\`, \`short\`, and \`long\` can vary depending on the system's architecture (e.g., an \`int\` might take up 2 bytes on an 8-bit microcontroller and 4 bytes on a 64-bit CPU).

To guarantee consistent sizing across all machines, C introduces **fixed-width integer types** inside the \`<stdint.h>\` header.

### Common Fixed-Width Types
| Type | Size | Range | Printf Specifier |
| :--- | :--- | :--- | :--- |
| **\`int8_t\`** | 8 bits (1 byte) | -128 to 127 | \`%d\` |
| **\`uint8_t\`** | 8 bits (1 byte) | 0 to 255 | \`%u\` |
| **\`int16_t\`** | 16 bits (2 bytes) | -32,768 to 32,767 | \`%d\` |
| **\`uint16_t\`** | 16 bits (2 bytes) | 0 to 65,535 | \`%u\` |
| **\`int32_t\`** | 32 bits (4 bytes) | -2,147,483,648 to 2,147,483,647 | \`%d\` |
| **\`uint32_t\`** | 32 bits (4 bytes) | 0 to 4,294,967,295 | \`%u\` |
| **\`int64_t\`** | 64 bits (8 bytes) | -9.22e18 to 9.22e18 | \`%lld\` |
| **\`uint64_t\`** | 64 bits (8 bytes) | 0 to 1.84e19 | \`%llu\` |

*Note: The 'u' prefix stands for **unsigned** (non-negative only). Stripping the sign bit doubles the positive range compared to the signed version.*

### When to Use Fixed-Width Integers
While standard \`int\` is fine for general calculations, fixed-width types are essential when:
1. **Embedded Systems:** Programming small microcontrollers with limited RAM.
2. **File Serialization:** Writing exact binary structures to files.
3. **Networking:** Sending data packets between different architectures (like x86 vs. ARM).

### Real-Life Example: Battery Level
A battery percentage is always between 0 and 100. Instead of dedicating 4 bytes (\`int\`), you can use \`uint8_t\` which takes only 1 byte of memory.`,
      codeSnippet: `#include <stdio.h>
#include <stdint.h>  // Required header

int main() {
  // 1. Instantiating various sizes
  int8_t a = 100;
  int16_t b = 30000;
  int32_t c = 2000000;
  int64_t d = 9000000000LL;

  printf("8-bit: %d (size: %zu byte)\\n", a, sizeof(a));
  printf("16-bit: %d (size: %zu bytes)\\n", b, sizeof(b));
  printf("32-bit: %d (size: %zu bytes)\\n", c, sizeof(c));
  printf("64-bit: %lld (size: %zu bytes)\\n\\n", d, sizeof(d));

  // 2. Memory optimization example
  uint8_t battery = 87;
  printf("Battery level: %u%% (size: %zu byte)\\n", battery, sizeof(battery));

  return 0;
}`,
      codeOutput: "8-bit: 100 (size: 1 byte)\n16-bit: 30000 (size: 2 bytes)\n32-bit: 2000000 (size: 4 bytes)\n64-bit: 9000000000 (size: 8 bytes)\n\nBattery level: 87% (size: 1 byte)",
      quiz: {
        question: "Which header file must be included in your program to use fixed-width integer types like uint32_t?",
        options: [
          "<time.h>",
          "<stdlib.h>",
          "<stdint.h>",
          "<stddef.h>"
        ],
        correctAnswerIndex: 2,
        explanation: "The <stdint.h> header file contains the declarations and range macro limits for all fixed-width signed and unsigned integer types in C."
      }
    }
  ]
};
