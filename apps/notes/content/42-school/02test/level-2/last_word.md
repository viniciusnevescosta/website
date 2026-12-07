---
title: "last_word"
description: "Print the last word of a single argument."
---

Print the last word of a single argument.

Program · Allowed calls — `write`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_2/last_word/SUBJECT.md)

### `last_word.c`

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
        char *end = s;
        while (*end)
            end++;
        while (end > s && blank(end[-1]))
            end--;
        char *start = end;
        while (start > s && !blank(start[-1]))
            start--;
        write(1, start, end - start);
    }
    write(1, "\n", 1);
}
```

## How it works

Walk to the end and skip trailing spaces and tabs backwards. That gives the boundary just after the word. Walk a second pointer left to find its start. Their difference is the number of bytes to write. Check the left boundary before looking one byte back.
