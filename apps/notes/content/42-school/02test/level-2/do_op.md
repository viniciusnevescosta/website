---
title: "do_op"
description: "Read two integers and an operator and print the result."
---

Read two integers and an operator and print the result.

Program · Allowed calls — `atoi`, `printf`, `write`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_2/do_op/SUBJECT.md)

### `do_op.c`

```c
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char **argv)
{
    if (argc == 4)
    {
        long a = atoi(argv[1]);
        long b = atoi(argv[3]);
        switch (*argv[2])
        {
            case '+': printf("%ld", a + b); break;
            case '-': printf("%ld", a - b); break;
            case '*': printf("%ld", a * b); break;
            case '/': printf("%ld", a / b); break;
            case '%': printf("%ld", a % b); break;
        }
    }
    printf("\n");
}
```

## How it works

The numbers are in `argv[1]` and `argv[3]`. The character between them chooses one case. `/` does integer division, so `-7 / 3` gives `-2`. When testing multiplication in a shell, quote `'*'` so the shell passes it through.
