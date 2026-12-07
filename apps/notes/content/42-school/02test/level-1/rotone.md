---
title: "rotone"
description: "Replace each letter with the next letter in the alphabet."
---

Replace each letter with the next letter in the alphabet.

Program · Allowed calls — `write`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_1/rotone/SUBJECT.md)

### `rotone.c`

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
                c = 'a' + (c - 'a' + 1) % 26;
            else if (c >= 'A' && c <= 'Z')
                c = 'A' + (c - 'A' + 1) % 26;
            write(1, &c, 1);
        }
    }
    write(1, "\n", 1);
}
```

## How it works

The calculation works like a clock with 26 positions. In `z`, the position is 25; adding one and taking the remainder gives zero, which maps back to `a`. Using a separate starting letter for uppercase keeps `Z` uppercase when it wraps to `A`.
