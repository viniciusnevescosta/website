---
title: "ft_list_size"
description: "Count the nodes of a linked list."
---

Count the nodes of a linked list.

Function · No library calls. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_3/ft_list_size/SUBJECT.md)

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

### `ft_list_size.c`

```c
#include "ft_list.h"

int ft_list_size(t_list *begin_list)
{
    int i;

    i = 0;
    while (begin_list != NULL)
    {
        begin_list = begin_list->next;
        i++;
    }

    return (i);
}
```

## How it works

Count one node and follow its `next` pointer. Repeating that step lands on `NULL` just after the last node. An empty list starts there and returns zero. Walking with a local pointer leaves every link intact.
