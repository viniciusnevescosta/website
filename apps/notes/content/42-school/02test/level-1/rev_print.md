---
title: "rev_print"
description: "Print one string from its last byte to its first."
---

Print one string from its last byte to its first.

Program · Allowed calls — `write`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_1/rev_print/SUBJECT.md)

### `rev_print.c`

```c
#include <unistd.h>

int main(int argc, char **argv)
{
    if (argc == 2)
    {
        char *s = argv[1];
        int end = 0;
        while (s[end])
            end++;
        while (end)
            write(1, &s[--end], 1);
    }
    write(1, "\n", 1);
}
```

## How it works

First walk to the zero byte. That index is one past the last letter, so decrement before writing. With `"abc"` the indices you print are 2, 1 and 0. An empty string skips the loop and still gets a newline.
