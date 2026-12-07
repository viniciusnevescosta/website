---
title: "pgcd"
description: "Print the greatest common divisor of two positive integers."
---

Print the greatest common divisor of two positive integers.

Program · Allowed calls — `printf`, `atoi`, `malloc`, `free`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_3/pgcd/SUBJECT.md)

### `pgcd.c`

```c
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char **argv)
{
    if (argc == 3)
    {
        int a = atoi(argv[1]);
        int b = atoi(argv[2]);
        while (b)
        {
            int rest = a % b;
            a = b;
            b = rest;
        }
        printf("%d", a);
    }
    printf("\n");
}
```

## How it works

Replace the pair with the second number and the remainder. For 18 and 12, the pairs are `(18,12)`, `(12,6)` and `(6,0)`. When the second number becomes zero, the first holds the answer. Save the remainder before changing either number.
