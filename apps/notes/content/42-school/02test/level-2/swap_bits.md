---
title: "swap_bits"
description: "Exchange the high and low four-bit halves of a byte."
---

Exchange the high and low four-bit halves of a byte.

Function · No library calls. [Practice subject](https://github.com/viniciusnevescosta/rank02lings/blob/main/practice/level_2/swap_bits/SUBJECT.md)

### `swap_bits.c`

```c
unsigned char swap_bits(unsigned char octet)
{
    return (octet << 4) | (octet >> 4);
}
```

## How it works

Think in hexadecimal, where each digit represents four bits. For `0xAB`, shifting right moves `A` into the low half. Shifting left moves `B` into the high half. OR combines them, and the unsigned-byte return type keeps `0xBA`.
