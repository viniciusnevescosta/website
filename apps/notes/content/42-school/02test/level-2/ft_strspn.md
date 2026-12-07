---
title: "ft_strspn"
description: "Count the initial bytes that all belong to the accept set."
---

Count the initial bytes that all belong to the accept set.

Function · No library calls. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_2/ft_strspn/SUBJECT.md)

### `ft_strspn.c`

```c
#include <stddef.h>

static int contains(const char *set, char c)
{
    while (*set)
    {
        if (*set == c)
            return 1;
        set++;
    }
    return 0;
}

size_t ft_strspn(const char *s, const char *accept)
{
    size_t i = 0;

    while (s[i] && contains(accept, s[i]))
        i++;
    return i;
}
```

## How it works

Start at the first byte and keep going while the set contains it. For `"cab!a"` and `"abc"`, stop at `!` and return 3. A matching letter later in the string cannot extend the initial run.
