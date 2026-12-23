# The last digit of the order

**[Ilya Taboukhi](https://alphaagencydubai.github.io/ilya-taboukhi/)** · Founder of Alpha Agency and Tayidshod · 23 December 2026

[Try the comparison](https://alphaagencydubai.github.io/ilya-taboukhi/locale-lab/#ur-PK) · [نسخهٔ فارسی](https://alphaagencydubai.github.io/ilya-taboukhi/locale-lab/fa.html) · [Reference data](./results.json) · [CSV](./results.csv)

Change the final 8 in 12,345,678 to a 9. Anyone looking at the number can tell the two amounts apart. A surprisingly short line of checkout code can make them identical.

```js
const first = "12,345,678"
const second = "12,345,679"
console.log(parseInt(first, 10), parseInt(second, 10))  // 12 12
console.log(Number(first), Number(second))            // NaN NaN
```

One question that connects my design work with payment software is what survives the trip from one screen to the next. A designer sees a beautifully grouped number. A developer sees a string. A customer expects the number they copied.

I wanted a test that a designer and an engineer could run together without touching a payment account. I chose two integers one unit apart, formatted each under 16 language and region settings, and compared two implementations. One was the internationalization library in Node.js. The other was Apple's Foundation NumberFormatter on a Mac.

## Cover everything after the first comma

One instructive pair was Urdu as used in Pakistan. Node displayed 12,345,678. The Mac displayed 1,23,45,678. Try covering everything after the first comma in each line. You are left with 12 on one screen and 1 on the other.

That is what JavaScript’s parseInt does to these strings when given base ten. The first comma ends its run of digits. Both versions of the original amount lose their last digit along with everything else after that comma. The function is doing what it was designed to do. Choosing it to interpret a formatted amount is the mistake.

| Locale | Node.js 24.18.0 | Foundation on macOS 26.2 | What changed |
|---|---|---|---|
| Urdu, Pakistan | `12,345,678` | `1,23,45,678` | Grouping |
| German, Switzerland | `12'345'678` | `12’345’678` | Apostrophe (U+0027 vs U+2019) |
| Bengali, Bangladesh | `১২,৩৪৫,৬৭৮` | `1,23,45,678` | Digit family |
| Persian, Iran | `۱۲٬۳۴۵٬۶۷۸` | `۱۲٬۳۴۵٬۶۷۸` | Identical control example |

Persian raised a different question. The Mac and Node produced exactly the same string. Both looked right to a Persian reader. Yet parseInt couldn't read even the first digit. Matching screenshots would have missed that.

## A two-order test

Here is the exercise I would give a product team. Put two orders one unit apart on a test screen. Copy each displayed amount into the next field. Check whether the same value and unit survive. If the field cannot interpret the text confidently, can a customer see the problem before confirming anything?

In 12 of the 16 settings for Node and 13 for the Mac, reading both formatted strings with JavaScript’s `parseInt(s, 10)` gave the same shortened integer. Both strings gave NaN in the other settings. The corresponding ungrouped ASCII inputs were read correctly. The Mac supplied formatted text only. JavaScript performed the parsing in both comparisons.

These were 64 formatted strings from a deliberately selected set of locales. They tell us how two software versions behaved. We did not test a bank, a live checkout or a customer’s phone. Your browser may produce a third result.

## Check the numbers yourself

The files in this directory use only standard libraries. Copy [verify.mjs](./verify.mjs), [results.json](./results.json) and [apple.json](./apple.json) to the same directory. To test the recorded data without changing it, run

```sh
node verify.mjs
```

To regenerate the comparison independently on a Mac with Swift and Node, download [format.swift](./format.swift) and [compare.mjs](./compare.mjs), then run

```sh
swift format.swift > my-apple.json
node compare.mjs my-apple.json > my-results.json
```

Use `node compare.mjs apple.json > my-results.json` for a new Node run using the recorded Mac strings. Unicode code points are included in each result so that typographic substitutions in spreadsheet software are visible. A parser result of `null` represents NaN. Node used ICU 78.3 and CLDR 48. The Apple run used Swift 6.3.3. Locale data can change across releases.

[JavaScript parseInt behaviour](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt) · [Apple NumberFormatter](https://developer.apple.com/documentation/foundation/numberformatter) · [Earlier Persian and Arabic digit exercise](https://alphaagencydubai.github.io/ilya-taboukhi/amount-test/#a1-21)
