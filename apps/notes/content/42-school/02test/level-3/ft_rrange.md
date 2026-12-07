---
title: "ft_rrange"
description: "Allocate an inclusive sequence from end back to start."
---

Allocate an inclusive sequence from end back to start.

Function · Allowed calls — `malloc`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_3/ft_rrange/SUBJECT.md)

### `ft_rrange.c`

```c
#include <stdint.h>
#include <stdlib.h>

int *ft_rrange(int start, int end)
{
    long long first = end;
    long long last = start;
    int step = first <= last ? 1 : -1;
    long long count = (last - first) * step + 1;
    if ((unsigned long long)count > SIZE_MAX / sizeof(int))
        return NULL;
    int *values = malloc(count * sizeof(int));
    if (values)
        for (long long i = 0; i < count; i++)
            values[i] = first + i * step;
    return values;
}
```

## How it works

Read the argument names carefully. The first value you store is `end`. For arguments `(-1, 2)`, write `[2, 1, 0, -1]`. After choosing the first and last values, the step and length follow the same rule as `ft_range`.
