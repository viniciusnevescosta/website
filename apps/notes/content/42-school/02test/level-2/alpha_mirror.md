---
title: "alpha_mirror"
description: "Replace each letter with its mirror at the other end of the alphabet."
---

Replace each letter with its mirror at the other end of the alphabet.

Program · Allowed calls — `write`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_2/alpha_mirror/SUBJECT.md)

### `alpha_mirror.c`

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
                c = 'z' - (c - 'a');
            else if (c >= 'A' && c <= 'Z')
                c = 'Z' - (c - 'A');
            write(1, &c, 1);
        }
    }
    write(1, "\n", 1);
}
```

## How it works

Measure from the beginning and subtract that distance from the end. The letter `d` is three positions after `a`, so its mirror is three before `z`: `w`. Do the same calculation with capitals.
