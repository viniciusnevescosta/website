---
title: "rstr_capitalizer"
description: "Uppercase the last character of each word if it is a letter, and lowercase its other letters."
---

Uppercase the last character of each word if it is a letter, and lowercase its other letters.

Program · Allowed calls — `write`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_3/rstr_capitalizer/SUBJECT.md)

### `rstr_capitalizer.c`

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
            if (c >= 'a' && c <= 'z' && (!s[i + 1] || blank(s[i + 1])))
                c -= 'a' - 'A';
            write(1, &c, 1);
        }
        write(1, "\n", 1);
    }
}
```

## How it works

Look one byte ahead. A word ends when the next byte is a space, a tab or the zero byte. Lowercase the current letter first, then uppercase it if it ends the word. In `"HELLO!"`, the last character is punctuation, so the result is `"hello!"`.
