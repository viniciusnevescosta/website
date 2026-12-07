---
title: "ft_strdup"
description: "Allocate a separate copy of a string."
---

Allocate a separate copy of a string.

Function · Allowed calls — `malloc`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_2/ft_strdup/SUBJECT.md)

### `ft_strdup.c`

```c
#include <stdlib.h>

char *ft_strdup(char *src)
{
    size_t len = 0;
    while (src[len])
        len++;
    char *copy = malloc(len + 1);
    if (copy)
        for (size_t i = 0; i <= len; i++)
            copy[i] = src[i];
    return copy;
}
```

## How it works

Count the bytes and reserve one extra for the zero byte. The copy loop uses `<= len` to include that byte. Even duplicating `""` needs one byte of storage. The caller can change and free the copy independently.
