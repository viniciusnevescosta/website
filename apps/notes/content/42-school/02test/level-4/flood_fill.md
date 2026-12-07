---
title: "flood_fill"
description: "Replace the connected region at the starting point with F."
---

Replace the connected region at the starting point with `F`.

Function · No library calls. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_4/flood_fill/SUBJECT.md)

### `flood_fill.h`

```c
#ifndef FLOOD_FILL_H
# define FLOOD_FILL_H

typedef struct s_point
{
    int x;
    int y;
}   t_point;

void flood_fill(char **tab, t_point size, t_point begin);

#endif
```

### `flood_fill.c`

```c
#include "flood_fill.h"

static void fill(char **tab, t_point size, int x, int y, char target)
{
    if (x < 0 || y < 0 || x >= size.x || y >= size.y || tab[y][x] != target)
        return;
    tab[y][x] = 'F';
    fill(tab, size, x - 1, y, target);
    fill(tab, size, x + 1, y, target);
    fill(tab, size, x, y - 1, target);
    fill(tab, size, x, y + 1, target);
}

void flood_fill(char **tab, t_point size, t_point begin)
{
    if (begin.x < 0 || begin.y < 0 || begin.x >= size.x || begin.y >= size.y)
        return;
    char target = tab[begin.y][begin.x];
    if (target != 'F')
        fill(tab, size, begin.x, begin.y, target);
}
```

## How it works

Save the starting character before changing anything. At each cell, check the bounds, check the original character, paint it, then visit its four neighbors. Painting first prevents a neighbor from sending you straight back forever. If the starting character is already `F`, stop immediately. Index the grid as `tab[y][x]`.
