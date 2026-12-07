---
title: "ft_putstr"
description: "Write a string to standard output."
---

Write a string to standard output.

Function · Allowed calls — `write`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_1/ft_putstr/SUBJECT.md)

### `ft_putstr.c`

```c
#include <unistd.h>

void ft_putstr(char *str)
{
    while (*str)
    {
        write(1, str, 1);
        str++;
    }
}
```

## How it works

The pointer already holds the address that `write` needs. Write one byte, move to the next, and stop at the zero byte. An empty string prints nothing. The exercise asks for the string itself, so there is no extra newline.
