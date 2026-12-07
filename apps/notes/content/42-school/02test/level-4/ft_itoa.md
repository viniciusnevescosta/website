---
title: "ft_itoa"
description: "Allocate a string containing the decimal representation of an int."
---

Allocate a string containing the decimal representation of an int.

Function · Allowed calls — `malloc`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_4/ft_itoa/SUBJECT.md)

### `ft_itoa.c`

```c
#include <stdlib.h>

char *ft_itoa(int nbr)
{
    long long n = nbr;
    if (n < 0)
        n = -n;
    int len = 1 + (nbr < 0);
    for (long long rest = n; rest >= 10; rest /= 10)
        len++;

    char *s = malloc(len + 1);
    if (!s)
        return NULL;
    s[len] = '\0';
    do
    {
        len--;
        s[len] = '0' + n % 10;
        n /= 10;
    } while (n > 0);
    if (nbr < 0)
        s[0] = '-';
    return s;
}
```

## How it works

Count the digits and reserve room for a minus sign and the zero byte. Fill digits from right to left because the remainder gives the last digit first. The loop runs at least once for zero. Widen the input before negating it so the smallest 32-bit int has a representable positive magnitude.
