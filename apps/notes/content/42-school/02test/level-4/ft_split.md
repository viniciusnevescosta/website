---
title: "ft_split"
description: "Split a string into separately allocated words and finish the pointer array with NULL."
---

Split a string into separately allocated words and finish the pointer array with `NULL`.

Function · Allowed calls — `malloc`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_4/ft_split/SUBJECT.md)

### `ft_split.c`

```c
#include <stdlib.h>

static int blank(char c)
{
    return c == ' ' || c == '\t' || c == '\n';
}

char **ft_split(char *str)
{
    size_t count = 0;
    for (size_t i = 0; str[i]; i++)
        if (!blank(str[i]) && (!i || blank(str[i - 1])))
            count++;
    char **words = malloc((count + 1) * sizeof(*words));
    if (!words)
        return NULL;
    for (size_t i = 0; i < count; i++)
    {
        while (blank(*str))
            str++;
        size_t len = 0;
        while (str[len] && !blank(str[len]))
            len++;
        words[i] = malloc(len + 1);
        if (!words[i])
        {
            words[i] = NULL;
            return words;
        }
        for (size_t j = 0; j < len; j++)
            words[i][j] = *str++;
        words[i][len] = '\0';
    }
    words[count] = NULL;
    return words;
}
```

## How it works

Count word starts first: a nonblank at the beginning or just after a blank. For each word, skip blanks, measure, allocate and copy. There are two endings to remember: a zero byte for each word and a null pointer for the array. Empty input gives an array whose first pointer is null. Only `malloc` is allowed here; if a later word allocation fails, this version returns a terminated partial array that the caller can free.
