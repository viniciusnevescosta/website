---
title: "ft_atoi"
description: "Convert the signed decimal prefix of a string to an integer."
---

Convert the signed decimal prefix of a string to an integer.

Function · No library calls. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_2/ft_atoi/SUBJECT.md)

### `ft_atoi.c`

```c
int ft_atoi(const char *str)
{
    int sign = 1;
    int result = 0;

    while (*str == ' ' || (*str >= '\t' && *str <= '\r'))
        str++;
    if (*str == '-' || *str == '+')
    {
        if (*str == '-')
            sign = -1;
        str++;
    }
    while (*str >= '0' && *str <= '9')
    {
        result = result * 10 + sign * (*str - '0');
        str++;
    }
    return result;
}
```

## How it works

Skip whitespace, read one optional sign, then collect consecutive digits. Each multiplication by ten shifts the previous digits one place. For `" -42x"` the running value goes from 0 to -4 to -42 and stops at `x`. Applying the sign as you go also handles the smallest representable int.
