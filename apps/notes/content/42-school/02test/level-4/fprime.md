---
title: "fprime"
description: "Print the prime factors of a positive integer in ascending order."
---

Print the prime factors of a positive integer in ascending order.

Program · Allowed calls — `printf`, `atoi`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_4/fprime/SUBJECT.md)

### `fprime.c`

```c
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char **argv)
{
    if (argc == 2)
    {
        int n = atoi(argv[1]);
        for (int d = 2; d <= n / d; d++)
            while (n % d == 0)
            {
                printf("%d*", d);
                n /= d;
            }
        printf("%d", n);
    }
    printf("\n");
}
```

## How it works

Try divisors from two upward. Each time one divides evenly, print it with a star and divide it out. Try the same divisor again: 12 needs two copies of 2. When the loop ends, print the remaining number without a star. This gives `2*2*3` for 12 and `1` for 1.
