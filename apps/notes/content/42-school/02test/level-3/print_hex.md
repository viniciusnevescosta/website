---
title: "print_hex"
description: "Read a decimal number and print it in lowercase hexadecimal."
---

Read a decimal number and print it in lowercase hexadecimal.

Program · Allowed calls — `write`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_3/print_hex/SUBJECT.md)

### `print_hex.c`

```c
#include <unistd.h>

static unsigned int decimal(const char *s)
{
    unsigned int n = 0;
    while (*s >= '0' && *s <= '9')
        n = n * 10 + (*s++ - '0');
    return n;
}

static void hex(unsigned int n)
{
    if (n >= 16)
        hex(n / 16);
    write(1, &"0123456789abcdef"[n % 16], 1);
}

int main(int argc, char **argv)
{
    if (argc == 2)
        hex(decimal(argv[1]));
    write(1, "\n", 1);
}
```

## How it works

Read the input in base 10, then print the result in base 16. The remainder selects a character from `0123456789abcdef`. For 31, print the quotient 1 before the remainder 15, giving `1f`. Zero still goes through the final write.
