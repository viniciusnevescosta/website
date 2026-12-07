---
title: "lcm"
description: "Return the least common multiple of two unsigned integers."
---

Return the least common multiple of two unsigned integers.

Function · No library calls. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_3/lcm/SUBJECT.md)

### `lcm.c`

```c
unsigned int lcm(unsigned int a, unsigned int b)
{
    if (!a || !b)
        return 0;
    unsigned int x = a, y = b;
    while (y)
    {
        unsigned int rest = x % y;
        x = y;
        y = rest;
    }
    return a / x * b;
}
```

## How it works

First find the greatest common divisor with remainders. For 12 and 18 it is 6, so the least common multiple is `(12 / 6) * 18 = 36`. Divide before multiplying to avoid a needlessly large intermediate result. If either input is zero, return zero.
