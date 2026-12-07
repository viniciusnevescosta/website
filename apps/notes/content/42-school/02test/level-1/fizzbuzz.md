---
title: "fizzbuzz"
description: "Print 1 through 100, replacing multiples of three with fizz and multiples of five with buzz."
---

Print 1 through 100, replacing multiples of three with `fizz` and multiples of five with `buzz`.

Program · Allowed calls — `write`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_1/fizzbuzz/SUBJECT.md)

### `fizzbuzz.c`

```c
#include <unistd.h>

static void putnum(unsigned long long n)
{
    if (n >= 10)
        putnum(n / 10);
    char c = '0' + n % 10;
    write(1, &c, 1);
}

int main(void)
{
    for (int n = 1; n <= 100; n++)
    {
        if (n % 3 == 0)
            write(1, "fizz", 4);
        if (n % 5 == 0)
            write(1, "buzz", 4);
        if (n % 3 != 0 && n % 5 != 0)
            putnum(n);
        write(1, "\n", 1);
    }
}
```

## How it works

Use two independent checks. At 15, both succeed, so the writes spell `fizzbuzz` on the same line. Print the number only when neither check succeeds. To print 42 with `write`, the recursive call prints 4 first, then the current call prints 2.
