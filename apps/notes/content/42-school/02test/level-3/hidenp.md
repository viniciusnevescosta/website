---
title: "hidenp"
description: "Print 1 if the first argument is a subsequence of the second, or 0 otherwise."
---

Print 1 if the first argument is a subsequence of the second, or 0 otherwise.

Program · Allowed calls — `write`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_3/hidenp/SUBJECT.md)

### `hidenp.c`

```c
#include <unistd.h>

int main(int argc, char **argv)
{
    if (argc == 3)
    {
        char *wanted = argv[1];
        for (char *s = argv[2]; *s && *wanted; s++)
            if (*s == *wanted)
                wanted++;
        write(1, *wanted ? "0" : "1", 1);
    }
    write(1, "\n", 1);
}
```

## How it works

Scan the longer search space with one pointer and advance the wanted letter only when it matches. `"aa"` is hidden in `"aba"` because you find the two letters in order. An empty first string is already complete, so it gives 1.
