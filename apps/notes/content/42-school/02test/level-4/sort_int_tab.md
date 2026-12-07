---
title: "sort_int_tab"
description: "Sort an integer array in place from smallest to largest."
---

Sort an integer array in place from smallest to largest.

Function · No library calls. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_4/sort_int_tab/SUBJECT.md)

### `sort_int_tab.c`

```c
void sort_int_tab(int *tab, unsigned int size)
{
    while (size > 1)
    {
        for (unsigned int i = 1; i < size; i++)
        {
            if (tab[i - 1] > tab[i])
            {
                int saved = tab[i - 1];
                tab[i - 1] = tab[i];
                tab[i] = saved;
            }
        }
        size--;
    }
}
```

## How it works

Walk across the array swapping adjacent values when the left one is larger. After one pass the largest remaining value is at the right edge, so shorten the next pass by one. Equal values stay in the array. Sizes zero and one need no pass.
