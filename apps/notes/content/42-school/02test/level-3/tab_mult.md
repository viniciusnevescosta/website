---
title: "tab_mult"
description: "Print the multiplication table for one number, from 1 through 9."
---

Print the multiplication table for one number, from 1 through 9.

Program · Allowed calls — `write`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_3/tab_mult/SUBJECT.md)

### `tab_mult.c`

```c
#include <unistd.h>

static unsigned int decimal(const char *s)
{
    unsigned int n = 0;
    while (*s >= '0' && *s <= '9')
        n = n * 10 + (*s++ - '0');
    return n;
}

static void putnum(unsigned long long n)
{
    if (n >= 10)
        putnum(n / 10);
    char c = '0' + n % 10;
    write(1, &c, 1);
}

int main(int argc, char **argv)
{
    if (argc != 2)
        write(1, "\n", 1);
    else
    {
        unsigned int n = decimal(argv[1]);
        for (unsigned int i = 1; i <= 9; i++)
        {
            putnum(i);
            write(1, " x ", 3);
            putnum(n);
            write(1, " = ", 3);
            putnum(i * n);
            write(1, "\n", 1);
        }
    }
}
```

## How it works

Parse the argument once. On each line print the multiplier, the literal ` x `, the original number, the literal ` = `, and their product. For input 12, the last line is `9 x 12 = 108`. The same decimal helper prints all three numbers.
