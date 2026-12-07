---
title: "paramsum"
description: "Print how many arguments the program received."
---

Print how many arguments the program received.

Program · Allowed calls — `write`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_3/paramsum/SUBJECT.md)

### `paramsum.c`

```c
#include <unistd.h>

static void putnbr(int n)
{
    char digit;

    if (n > 9)
        putnbr(n / 10);
    digit = '0' + (n % 10);
    write(1, &digit, 1);
}

int main(int argc, char **argv)
{
    (void)argv;
    putnbr(argc - 1);
    write(1, "\n", 1);

    return (0);
}
```

## How it works

The executable name occupies `argv[0]`, so the answer is `argc - 1`. To print a decimal number with `write`, print its earlier digits recursively before its last digit. With no arguments, the last-digit write still prints `0`.
