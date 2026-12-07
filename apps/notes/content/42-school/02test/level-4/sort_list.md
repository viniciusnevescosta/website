---
title: "sort_list"
description: "Sort a list of integers in place using its comparison function."
---

Sort a list of integers in place using its comparison function.

Function · No library calls. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_4/sort_list/SUBJECT.md)

### `list.h`

Use this type to practice locally. The subject lists only the C file for submission.

```c
#ifndef LIST_H
# define LIST_H

typedef struct s_list
{
    int             data;
    struct s_list   *next;
}   t_list;

#endif
```

### `sort_list.c`

```c
#include "list.h"

t_list *sort_list(t_list *lst, int (*cmp)(int, int))
{
    for (t_list *first = lst; first; first = first->next)
    {
        for (t_list *other = first->next; other; other = other->next)
        {
            if (!cmp(first->data, other->data))
            {
                int saved = first->data;
                first->data = other->data;
                other->data = saved;
            }
        }
    }
    return lst;
}
```

## How it works

For each position, compare it with every later node and swap the integer values when the pair is out of order. The comparator returns nonzero for a pair already in the right order. Swapping values keeps all the links intact, so you return the original head. Equal values are kept.
