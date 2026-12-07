---
title: "ft_list_foreach"
description: "Call a function once on each node’s data."
---

Call a function once on each node’s data.

Function · No library calls. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_4/ft_list_foreach/SUBJECT.md)

### `ft_list.h`

```c
#ifndef FT_LIST_H
# define FT_LIST_H

# include <stddef.h>

typedef struct s_list
{
    struct s_list   *next;
    void            *data;
}   t_list;

#endif
```

### `ft_list_foreach.c`

```c
#include "ft_list.h"

void ft_list_foreach(t_list *begin_list, void (*f)(void *))
{
    while (begin_list != NULL)
    {
        f(begin_list->data);
        begin_list = begin_list->next;
    }
}
```

## How it works

At each node, pass `begin_list->data` to the callback, then follow `next`. The callback receives the stored value’s address. Passing the node itself would point it at an entirely different object. An empty list makes zero calls.
