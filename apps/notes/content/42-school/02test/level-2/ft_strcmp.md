---
title: "ft_strcmp"
description: "Compare two strings byte by byte."
---

Compare two strings byte by byte.

Function · No library calls. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_2/ft_strcmp/SUBJECT.md)

### `ft_strcmp.c`

```c
int ft_strcmp(char *s1, char *s2)
{
    while (*s1 && *s1 == *s2)
    {
        s1++;
        s2++;
    }
    return (unsigned char)*s1 - (unsigned char)*s2;
}
```

## How it works

Skip the common prefix and subtract the first differing bytes as unsigned values. For `"car"` and `"cart"`, you end up comparing the zero byte with `'t'`, so the result is negative. Equal strings reach zero together.
