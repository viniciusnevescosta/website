---
title: "ft_strrev"
description: "Reverse a writable string in place and return its original address."
---

Reverse a writable string in place and return its original address.

Function · No library calls. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_2/ft_strrev/SUBJECT.md)

### `ft_strrev.c`

```c
char *ft_strrev(char *str)
{
    int len = 0;
    while (str[len])
        len++;
    for (int i = 0; i < len / 2; i++)
    {
        char tmp = str[i];
        str[i] = str[len - 1 - i];
        str[len - 1 - i] = tmp;
    }
    return str;
}
```

## How it works

Pair index `i` with `len - 1 - i`. For `"abcde"`, swap `a/e` and `b/d`; the middle `c` is already in place. Stop halfway or the second half of the loop will undo your swaps. Leave the zero byte at the end.
