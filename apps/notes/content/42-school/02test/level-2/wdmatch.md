---
title: "wdmatch"
description: "Print the first string if all its characters occur in order in the second string."
---

Print the first string if all its characters occur in order in the second string.

Program · Allowed calls — `write`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_2/wdmatch/SUBJECT.md)

### `wdmatch.c`

```c
#include <unistd.h>

int main(int argc, char **argv)
{
    if (argc == 3)
    {
        char *wanted = argv[1];
        for (char *s = argv[2]; *s && *wanted; s++)
            if (*s == *wanted)
                wanted++;
        if (!*wanted)
            write(1, argv[1], wanted - argv[1]);
    }
    write(1, "\n", 1);
}
```

## How it works

Walk through the second string once, moving `wanted` only on a match. For `"abc"` and `"a-b-c"`, it reaches the end of `"abc"`. Wait until then to print: if the final letter is missing, the output should be just a newline.
