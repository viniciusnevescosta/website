---
title: "first_word"
description: "Print the first word of one argument."
---

Print the first word of one argument.

Program · Allowed calls — `write`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_1/first_word/SUBJECT.md)

### `first_word.c`

```c
#include <unistd.h>

int main(int argc, char **argv)
{
    if (argc == 2)
    {
        char *s = argv[1];
        while (*s == ' ' || *s == '\t')
            s++;
        while (*s && *s != ' ' && *s != '\t')
        {
            write(1, s, 1);
            s++;
        }
    }
    write(1, "\n", 1);
}
```

## How it works

For `"   hello world"`, skip the leading blanks, then print `hello`. A blank here means a space or a tab. Test for the end of the string in the printing loop too: an argument made entirely of blanks should produce just the newline.
