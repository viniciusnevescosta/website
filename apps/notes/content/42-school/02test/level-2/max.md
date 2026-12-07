---
title: "max"
description: "Return the largest integer in an array, or zero for an empty array."
---

Return the largest integer in an array, or zero for an empty array.

Function · No library calls. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_2/max/SUBJECT.md)

### `max.c`

```c
int max(int *tab, unsigned int len)
{
    if (!len)
        return 0;
    int best = tab[0];
    for (unsigned int i = 1; i < len; i++)
        if (tab[i] > best)
            best = tab[i];
    return best;
}
```

## How it works

Start with the first real value. If the array is `[-7, -2]`, starting at zero would incorrectly keep zero as the answer. Check the length before reading the first element, then keep the largest value seen so far.
