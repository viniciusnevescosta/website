---
title: "union"
description: "Print the distinct bytes of two strings in the order of their first appearance."
---

Print the distinct bytes of two strings in the order of their first appearance.

Program · Allowed calls — `write`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_2/union/SUBJECT.md)

### `union.c`

```c
#include <unistd.h>

int main(int argc, char **argv)
{
    unsigned char seen[256] = {0};
    if (argc == 3)
        for (int arg = 1; arg <= 2; arg++)
            for (char *s = argv[arg]; *s; s++)
            {
                unsigned char c = *s;
                if (!seen[c])
                    write(1, s, 1);
                seen[c] = 1;
            }
    write(1, "\n", 1);
}
```

## How it works

Use one table for both strings. A zero in the byte’s slot means you can print it; mark that slot before processing the next byte. For `"aba"` and `"bca"` you get `abc`. An unsigned byte is a safe index from 0 to 255.
