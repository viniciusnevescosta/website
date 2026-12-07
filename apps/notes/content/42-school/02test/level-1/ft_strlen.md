---
title: "ft_strlen"
description: "Return the number of bytes before the string terminator."
---

Return the number of bytes before the string terminator.

Function · No library calls. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_1/ft_strlen/SUBJECT.md)

### `ft_strlen.c`

```c
int ft_strlen(char *str)
{
    int len = 0;
    while (str[len])
        len++;
    return len;
}
```

## How it works

In `"cat"`, the letters are at positions 0, 1 and 2. The zero byte is at position 3, exactly the length you want. Starting the count at zero also handles the empty string without a special case.
