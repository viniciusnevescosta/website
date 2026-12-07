---
title: "reverse_bits"
description: "Return a byte with its eight bits in reverse order."
---

Return a byte with its eight bits in reverse order.

Function · No library calls. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_2/reverse_bits/SUBJECT.md)

### `reverse_bits.c`

```c
unsigned char reverse_bits(unsigned char octet)
{
    unsigned char result = 0;
    for (int i = 0; i < 8; i++)
    {
        result = (result << 1) | (octet & 1);
        octet >>= 1;
    }
    return result;
}
```

## How it works

Take the rightmost input bit with `octet & 1`. Shift the result left to make room, attach that bit with OR, then shift the input right. Repeat exactly eight times. Starting with 1 must produce 128, even though the remaining seven input bits are zero.
