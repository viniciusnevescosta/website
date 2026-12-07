---
title: "search_and_replace"
description: "Print a string with every occurrence of one character replaced by another."
---

Print a string with every occurrence of one character replaced by another.

Program · Allowed calls — `write`, `exit`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_1/search_and_replace/SUBJECT.md)

### `search_and_replace.c`

```c
#include <unistd.h>

static int one_char(char *s)
{
    return s[0] && !s[1];
}

int main(int argc, char **argv)
{
    if (argc == 4 && one_char(argv[2]) && one_char(argv[3]))
    {
        for (char *s = argv[1]; *s; s++)
        {
            char c = *s;
            if (c == argv[2][0])
                c = argv[3][0];
            write(1, &c, 1);
        }
    }
    write(1, "\n", 1);
}
```

## How it works

Check the two character arguments before scanning. A valid one has a nonzero first byte and a zero second byte. For `banana`, `a` and `o`, the output is `bonono`. An invalid character argument gives just a newline.
