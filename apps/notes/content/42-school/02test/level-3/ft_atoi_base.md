---
title: "ft_atoi_base"
description: "Convert a string in base 2 through 16 to an int."
---

Convert a string in base 2 through 16 to an int.

Function · No library calls. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_3/ft_atoi_base/SUBJECT.md)

### `ft_atoi_base.c`

```c
static int digit_value(char c)
{
    if (c >= '0' && c <= '9')
        return c - '0';
    if (c >= 'a' && c <= 'f')
        return c - 'a' + 10;
    if (c >= 'A' && c <= 'F')
        return c - 'A' + 10;
    return -1;
}

int ft_atoi_base(const char *str, int base)
{
    int sign = 1;
    int result = 0;

    if (base < 2 || base > 16)
        return 0;
    if (*str == '-')
    {
        sign = -1;
        str++;
    }
    int digit = digit_value(*str);
    while (digit >= 0 && digit < base)
    {
        result = result * base + sign * digit;
        str++;
        digit = digit_value(*str);
    }
    return result;
}
```

## How it works

Map each character to its digit value first. Both `A` and `a` mean ten. A digit must be smaller than the base, so base 4 stops before `4` in `"1234"`. For `"-2A"` in base 16, the running value goes from -2 to -42. Only a leading minus has special meaning here.
