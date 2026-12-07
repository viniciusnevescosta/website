---
title: "repeat_alpha"
description: "Print each letter as many times as its position in the alphabet."
---

Print each letter as many times as its position in the alphabet.

Program · Allowed calls — `write`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_1/repeat_alpha/SUBJECT.md)

### `repeat_alpha.c`

```c
#include <unistd.h>

int main(int argc, char **argv)
{
    if (argc == 2)
    {
        for (char *s = argv[1]; *s; s++)
        {
            int count = 1;
            if (*s >= 'a' && *s <= 'z')
                count += *s - 'a';
            else if (*s >= 'A' && *s <= 'Z')
                count += *s - 'A';
            while (count--)
                write(1, s, 1);
        }
    }
    write(1, "\n", 1);
}
```

## How it works

Start the count at one. Subtracting `'a'` from `'c'` adds two more copies, so `c` prints three times. Use `'A'` for uppercase and print the original byte each time. Punctuation keeps the default count of one.
