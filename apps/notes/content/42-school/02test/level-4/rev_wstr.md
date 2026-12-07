---
title: "rev_wstr"
description: "Print the words of one argument in reverse order."
---

Print the words of one argument in reverse order.

Program · Allowed calls — `write`, `malloc`, `free`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_4/rev_wstr/SUBJECT.md)

### `rev_wstr.c`

```c
#include <unistd.h>

static int blank(char c)
{
    return c == ' ' || c == '\t';
}

int main(int argc, char **argv)
{
    if (argc == 2)
    {
        char *s = argv[1];
        int end = 0;
        while (s[end])
            end++;
        while (end && blank(s[end - 1]))
            end--;
        while (end)
        {
            int start = end;
            while (start && !blank(s[start - 1]))
                start--;
            write(1, s + start, end - start);
            end = start;
            while (end && blank(s[end - 1]))
                end--;
            if (end)
                write(1, " ", 1);
        }
    }
    write(1, "\n", 1);
}
```

## How it works

Walk backwards to locate a word, then write its bytes forward in one call. That turns `"one two"` into `"two one"` without reversing the letters. The end index is just past the word, so its length is `end - start`. Print a separator only when another word remains.
