---
title: "ft_strpbrk"
description: "Return a pointer to the earliest byte that also occurs in the accept set."
---

Return a pointer to the earliest byte that also occurs in the accept set.

Function · No library calls. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_2/ft_strpbrk/SUBJECT.md)

### `ft_strpbrk.c`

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

char *ft_strpbrk(const char *s, const char *accept)
{
    while (*s)
    {
        if (contains(accept, *s))
            return (char *)s;
        s++;
    }
    return NULL;
}
```

## How it works

Scan the input in its original order. For `"cloud"` and `"uo"`, the first match is `o`, so the returned pointer sees `"oud"`. The order of the accept set is irrelevant. Return `NULL` if the scan finds no match.
