---
title: "print_bits"
description: "Write all eight bits of an unsigned byte, most significant first."
---

Write all eight bits of an unsigned byte, most significant first.

Function · Allowed calls — `write`. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_2/print_bits/SUBJECT.md)

### `print_bits.c`

```c
#include <unistd.h>

void print_bits(unsigned char octet)
{
    for (int bit = 7; bit >= 0; bit--)
        write(1, (octet & (1 << bit)) ? "1" : "0", 1);
}
```

## How it works

The mask `1 << bit` selects one position. A nonzero result means that position holds a one. Walk from position 7 down to 0, so the byte 5 prints as `00000101`. The function adds no newline.
