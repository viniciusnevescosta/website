---
title: "ft_swap"
description: "Exchange the values of two integers through their addresses."
---

Exchange the values of two integers through their addresses.

Function · No library calls. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_1/ft_swap/SUBJECT.md)

### `ft_swap.c`

```c
void ft_swap(int *a, int *b)
{
    int tmp = *a;
    *a = *b;
    *b = tmp;
}
```

## How it works

If the numbers are 3 and 7, save 3 before writing 7 in its place. Then write the saved 3 into the second integer. Dereferencing with `*` changes the caller’s values.
