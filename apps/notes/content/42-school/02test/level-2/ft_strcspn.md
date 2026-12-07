---
title: "ft_strcspn"
description: "Count the initial bytes before any byte from the reject set appears."
---

Count the initial bytes before any byte from the reject set appears.

Function · No library calls. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_2/ft_strcspn/SUBJECT.md)

### `ft_strcspn.c`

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

size_t ft_strcspn(const char *s, const char *reject)
{
    size_t i = 0;

    while (s[i] && !contains(reject, s[i]))
        i++;
    return i;
}
```

## How it works

Ask whether the current byte occurs anywhere in the reject set. In `"hello"` with `"lo"`, you pass `h` and `e` and stop at the first `l`, returning 2. An empty reject set lets the whole string through.
