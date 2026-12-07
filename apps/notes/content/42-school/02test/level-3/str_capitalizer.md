---
title: "str_capitalizer"
description: "Uppercase the first character of each word if it is a letter, and lowercase its other letters."
---

Uppercase the first character of each word if it is a letter, and lowercase its other letters.

Program · Allowed calls — `write`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_3/str_capitalizer/SUBJECT.md)

### `str_capitalizer.c`

```c
#include <unistd.h>

static int blank(char c)
{
    return c == ' ' || c == '\t';
}

int main(int argc, char **argv)
{
    if (argc == 1)
        write(1, "\n", 1);
    for (int arg = 1; arg < argc; arg++)
    {
        char *s = argv[arg];
        for (int i = 0; s[i]; i++)
        {
            char c = s[i];
            if (c >= 'A' && c <= 'Z')
                c += 'a' - 'A';
            if (c >= 'a' && c <= 'z' && (i == 0 || blank(s[i - 1])))
                c -= 'a' - 'A';
            write(1, &c, 1);
        }
        write(1, "\n", 1);
    }
}
```

## How it works

Look one byte behind. A word begins at index zero or after a space or tab. Check index zero first so you never read before the string. For `"42HELLO WORLD"`, the result is `"42hello World"`. Each argument gets its own output line.
