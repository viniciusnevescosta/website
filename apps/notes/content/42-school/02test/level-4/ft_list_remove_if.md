---
title: "ft_list_remove_if"
description: "Remove every node whose data compares equal to the reference."
---

Remove every node whose data compares equal to the reference.

Function · Allowed calls — `free`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_4/ft_list_remove_if/SUBJECT.md)

### `ft_list.h`

Use this type to practice locally. The subject lists only the C file for submission.

```c
#ifndef FT_LIST_H
# define FT_LIST_H

typedef struct s_list
{
    struct s_list   *next;
    void            *data;
}   t_list;

#endif
```

### `ft_list_remove_if.c`

```c
#include "ft_list.h"
#include <stdlib.h>

void ft_list_remove_if(t_list **link, void *ref, int (*cmp)())
{
    while (link && *link)
    {
        t_list *node = *link;
        if (cmp(node->data, ref) == 0)
        {
            *link = node->next;
            free(node);
        }
        else
            link = &node->next;
    }
}
```

## How it works

Keep the address of the link that leads to the current node. A zero from `cmp` means a match. Redirect that link to the successor before freeing the node. Keep the same link for the next check: the successor might also match. This also handles removing the head. Only the node is freed; its data belongs to the caller.
