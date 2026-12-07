---
title: "camel_to_snake"
description: "Convert a lowerCamelCase argument to snake_case."
---

Convert a lowerCamelCase argument to snake_case.

Program · Allowed calls — `malloc`, `realloc`, `write`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_2/camel_to_snake/SUBJECT.md)

### `camel_to_snake.c`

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
            {
                write(1, "_", 1);
                c += 'a' - 'A';
            }
            write(1, &c, 1);
        }
    }
    write(1, "\n", 1);
}
```

## How it works

An uppercase letter marks the start of a new word. At `B` in `redBird`, write an underscore, turn `B` into `b`, then keep going. Printing as you scan means you need no extra buffer.
