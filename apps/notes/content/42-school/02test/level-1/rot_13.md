---
title: "rot_13"
description: "Move each letter 13 places forward, preserving its case."
---

Move each letter 13 places forward, preserving its case.

Program · Allowed calls — `write`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_1/rot_13/SUBJECT.md)

### `rot_13.c`

```c
#include <unistd.h>

int main(int argc, char **argv)
{
    if (argc == 2)
    {
        for (char *s = argv[1]; *s; s++)
        {
            char c = *s;
            if (c >= 'a' && c <= 'z')
                c = 'a' + (c - 'a' + 13) % 26;
            else if (c >= 'A' && c <= 'Z')
                c = 'A' + (c - 'A' + 13) % 26;
            write(1, &c, 1);
        }
    }
    write(1, "\n", 1);
}
```

## How it works

Subtract the first letter of the same case to get a position from 0 to 25. Add 13, take the remainder modulo 26, then add the first letter back. This makes `Z` wrap to `M`. Spaces and punctuation pass straight through.
