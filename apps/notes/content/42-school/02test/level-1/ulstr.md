---
title: "ulstr"
description: "Switch uppercase and lowercase letters in one string."
---

Switch uppercase and lowercase letters in one string.

Program · Allowed calls — `write`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_1/ulstr/SUBJECT.md)

### `ulstr.c`

```c
#include <unistd.h>

int main(int argc, char **argv)
{
    if (argc == 2)
    {
        for (char *s = argv[1]; *s; s++)
        {
            char c = *s;
            if (c >= 'A' && c <= 'Z')
                c += 'a' - 'A';
            else if (c >= 'a' && c <= 'z')
                c -= 'a' - 'A';
            write(1, &c, 1);
        }
    }
    write(1, "\n", 1);
}
```

## How it works

The distance between `'a'` and `'A'` is the amount to add or subtract. Use `else if` so a letter you have just changed cannot get changed back. For example, `aB9` becomes `Ab9`.
