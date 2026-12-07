---
title: "add_prime_sum"
description: "Print the sum of all primes up to and including a positive integer."
---

Print the sum of all primes up to and including a positive integer.

Program · Allowed calls — `write`, `exit`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_3/add_prime_sum/SUBJECT.md)

### `add_prime_sum.c`

```c
#include <unistd.h>

static void putnum(unsigned long long n)
{
    if (n >= 10)
        putnum(n / 10);
    char c = '0' + n % 10;
    write(1, &c, 1);
}

static int prime(unsigned int n)
{
    for (unsigned int d = 2; d <= n / d; d++)
        if (n % d == 0)
            return 0;
    return n >= 2;
}

int main(int argc, char **argv)
{
    unsigned int limit = 0;
    unsigned long long sum = 0;
    if (argc == 2)
    {
        char *s = argv[1];
        while (*s >= '0' && *s <= '9')
            limit = limit * 10 + (*s++ - '0');
        if (*s)
            limit = 0;
    }
    for (unsigned long long n = 2; n <= limit; n++)
        if (prime(n))
            sum += n;
    putnum(sum);
    write(1, "\n", 1);
}
```

## How it works

Try possible divisors starting at two. As soon as one divides evenly, the candidate is composite. You can stop at the square root because factors come in pairs. For 7, add 2, 3, 5 and 7 to get 17. A missing or invalid positive argument produces zero.
