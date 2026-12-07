---
title: "snake_to_camel"
description: "Convert a snake_case argument to lowerCamelCase."
---

Convert a snake_case argument to lowerCamelCase.

Program · Allowed calls — `malloc`, `free`, `realloc`, `write`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_2/snake_to_camel/SUBJECT.md)

### `snake_to_camel.c`

```c
#include <unistd.h>

int main(int argc, char **argv)
{
    if (argc == 2)
    {
        for (char *s = argv[1]; *s; s++)
        {
            char c = *s;
            if (c == '_' && s[1])
            {
                s++;
                c = *s - 'a' + 'A';
            }
            write(1, &c, 1);
        }
    }
    write(1, "\n", 1);
}
```

## How it works

In a valid snake_case name, an underscore introduces the next lowercase letter. Skip the underscore and print that letter in uppercase. For `red_bird`, one loop iteration consumes both `_` and `b`, and the next starts at `i`.
