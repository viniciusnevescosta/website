---
title: "is_power_of_2"
description: "Return 1 if an unsigned integer is a power of two, or 0 otherwise."
---

Return 1 if an unsigned integer is a power of two, or 0 otherwise.

Function · No library calls. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_2/is_power_of_2/SUBJECT.md)

### `is_power_of_2.c`

```c
int is_power_of_2(unsigned int n)
{
    if (n == 0)
        return 0;
    while (n % 2 == 0)
        n /= 2;
    return n == 1;
}
```

## How it works

Keep halving an even number. Eight goes 8 → 4 → 2 → 1, while twelve stops at 3. Handle zero first because halving zero would loop forever. One already qualifies as two to the power of zero.
