# is-twentyfive

Is it twenty-five? Now you can know for sure.

Works with numbers, strings, bigints, arrays and objects, and reads like a sentence:

```ts
is(25).twentyFive();                    // true
is('twenty-five').twentyFive();         // true
is(5).squared.twentyFive();             // true
is(4.9999).squared.roughly.twentyFive(); // true
is([10, 15]).sum.twentyFive();          // true
is(24).not.twentyFive();                // true
```

## Installation

```bash
npm i is-twentyfive
```

## Usage

```ts
import { is } from 'is-twentyfive';
// or: const { is } = require('is-twentyfive');
```

Every check ends with `.twentyFive()`, which returns a `boolean`.

### Numbers

```ts
is(25).twentyFive();     // true
is(24).twentyFive();     // false
is(0x19).twentyFive();   // true (it's still 25)
is(0b11001).twentyFive(); // true
```

### Strings

Digits, English words and radix prefixes all count. Case, spaces and hyphens are ignored.

```ts
is('25').twentyFive();          // true
is('twenty-five').twentyFive(); // true
is('Twenty Five').twentyFive(); // true
is('0x19').twentyFive();        // true
is('twenty-four').twentyFive(); // false
```

### BigInt

```ts
is(25n).twentyFive();           // true
is(27n).within(2).twentyFive(); // true
```

### Arrays

An array is twenty-five if every item is 25, or if it has exactly 25 items.

```ts
is([25, 25, 25]).twentyFive();        // true
is(Array(25).fill(0)).twentyFive();   // true
is([25, 24]).twentyFive();            // false
```

### Objects

An object is twenty-five if it has exactly 25 keys.

```ts
is({ a: 1 }).twentyFive(); // false
```

`null` and `undefined` are never twenty-five (and don't throw).

## Modifiers

Modifiers go before `.twentyFive()` and can be chained.

| Modifier | Meaning | Example |
| --- | --- | --- |
| `not` | Flip the result | `is(24).not.twentyFive() // true` |
| `roughly` | Within ±0.5 (objects: 24 to 26 keys) | `is(24.5).roughly.twentyFive() // true` |
| `within(y)` | Within ±`y` | `is(27).within(2).twentyFive() // true` |
| `squared` | Square it first | `is(5).squared.twentyFive() // true` |
| `sum` | Add up an array first | `is([10, 15]).sum.twentyFive() // true` |
| `half` | Halve it first | `is(50).half.twentyFive() // true` |

`squared`, `sum` and `half` turn the value into a new one, so everything else still works after them:

```ts
is(4.9999).squared.roughly.twentyFive();   // true (24.999...)
is(5.09).squared.within(1).twentyFive();   // true (25.9081)
is(6).not.squared.twentyFive();            // true (36)
is(['ten', 'fifteen']).sum.twentyFive();   // true
is([20, 30]).sum.half.twentyFive();        // true (50 / 2)
is(10).squared.half.half.twentyFive();     // true (100 / 2 / 2)
```

On arrays, `squared` and `half` apply to every item:

```ts
is([5, -5]).squared.twentyFive();  // true ([25, 25])
is([50, 50]).half.twentyFive();    // true ([25, 25])
```

## Making twenty-five

Need a twenty-five? `makeTwentyFive` has you covered.

```ts
import { makeTwentyFive } from 'is-twentyfive';

makeTwentyFive().number();       // 25
makeTwentyFive().string();       // 'twentyfive'
makeTwentyFive().string(true);   // '25'
makeTwentyFive().array();        // [25, 25, ... 25] (25 items)
makeTwentyFive().array(3);       // [25, 25, 25]
makeTwentyFive().object();       // { 1: 25, 2: 25, ... 25: 25 }
makeTwentyFive().object(2);      // { 1: 25, 2: 25 }
```

Everything it makes is twenty-five:

```ts
is(makeTwentyFive().object()).twentyFive(); // true
```

## License

MIT
