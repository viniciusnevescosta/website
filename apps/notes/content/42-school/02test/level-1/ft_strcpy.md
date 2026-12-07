---
title: "ft_strcpy"
description: "Copy the source string into the destination and return the destination."
---

Copy the source string into the destination and return the destination.

Function · No library calls. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_1/ft_strcpy/SUBJECT.md)

### `ft_strcpy.c`

```c
char *ft_strcpy(char *dest, char *src)
{
    int i = 0;
    while (src[i])
    {
        dest[i] = src[i];
        i++;
    }
    dest[i] = '\0';
    return dest;
}
```

## How it works

Use one index for both strings. After copying the letters, put the zero byte at the same index in the destination. Try copying `"hi"` over `"hello"`: that final zero is what stops the old `llo` from showing up. The caller provides enough space.
