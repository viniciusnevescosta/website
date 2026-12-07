---
title: "expand_str"
description: "Print the words with exactly three spaces between them."
---

Print the words with exactly three spaces between them.

Program · Allowed calls — `write`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_3/expand_str/SUBJECT.md)

### `expand_str.c`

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
                write(1, "   ", 3);
        }
    }
    write(1, "\n", 1);
}
```

## How it works

Use the same scan as `epur_str`. After printing a word, consume all spaces and tabs. If another word follows, write three spaces in one call. For a single word, the separator call never runs.
