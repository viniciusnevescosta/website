---
title: "rostring"
description: "Move the first word to the end and separate words with single spaces."
---

Move the first word to the end and separate words with single spaces.

Program · Allowed calls — `write`, `malloc`, `free`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_4/rostring/SUBJECT.md)

### `rostring.c`

```c
#include <unistd.h>

static int blank(char c)
{
    return c == ' ' || c == '\t';
}

int main(int argc, char **argv)
{
    if (argc > 1)
    {
        char *s = argv[1];
        while (blank(*s))
            s++;
        char *first = s;
        while (*s && !blank(*s))
            s++;
        int len = s - first;
        while (*s)
        {
            while (blank(*s))
                s++;
            if (!*s)
                break;
            while (*s && !blank(*s))
            {
                write(1, s, 1);
                s++;
            }
            write(1, " ", 1);
        }
        write(1, first, len);
    }
    write(1, "\n", 1);
}
```

## How it works

Save the start and length of the first word. Print each following word and one space, then write the saved first word last. For `"  one   two three "` you get `"two three one"`. With a single word the middle loop prints nothing. Only the first argument is used.
