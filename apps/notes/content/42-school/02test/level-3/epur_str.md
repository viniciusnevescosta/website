---
title: "epur_str"
description: "Print the words with exactly one space between them."
---

Print the words with exactly one space between them.

Program · Allowed calls — `write`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_3/epur_str/SUBJECT.md)

### `epur_str.c`

```c
#include <unistd.h>

static int blank(char c)
{
    return c == ' ' || c == '\t';
}

int main(int argc, char **argv)
{
    if (argc == 2)
    {
        char *s = argv[1];
        while (blank(*s))
            s++;
        while (*s)
        {
            while (*s && !blank(*s))
            {
                write(1, s, 1);
                s++;
            }
            while (blank(*s))
                s++;
            if (*s)
                write(1, " ", 1);
        }
    }
    write(1, "\n", 1);
}
```

## How it works

Skip leading blanks. Print a word, skip the entire gap after it, and write a space only if another word is waiting. That last check removes trailing spaces naturally. Tabs and spaces count as blanks.
