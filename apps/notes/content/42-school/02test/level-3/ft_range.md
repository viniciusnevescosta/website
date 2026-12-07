---
title: "ft_range"
description: "Allocate an inclusive sequence from start to end."
---

Allocate an inclusive sequence from start to end.

Function · Allowed calls — `malloc`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_3/ft_range/SUBJECT.md)

### `ft_range.c`

```c
#include <stdint.h>
#include <stdlib.h>

int *ft_range(int start, int end)
{
    long long first = start;
    long long last = end;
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

Choose a step of +1 or -1, then allocate the distance plus one. The extra slot includes both endpoints: 3 to 1 gives `[3, 2, 1]`. Equal endpoints need one slot. The wider arithmetic and size check keep the allocation calculation from wrapping.
