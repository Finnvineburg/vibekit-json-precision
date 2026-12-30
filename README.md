# JSON precision checks

A local command-line comparison of JavaScript, Python, Ruby and lossless-json. [Inspect all 24 recorded cases](https://runvibekit.com/research/json-number-precision/).

## Quick start

Use Node 22.23.4+, Python 3.9+ as python3 and Ruby with JSON on PATH. From this folder run:

~~~sh
npm ci
npm test
node compare.mjs
node compare.mjs fixtures/adjacent.json
~~~

Supply the path to a small UTF-8 JSON document with unique object keys to compare your own data. The CLI prints the serialized values and classifications. It runs locally and invokes the interpreters with data on standard input. Avoid sharing sensitive output.

Parse each input and serialize it compactly using the default number types in Node, Python and Ruby, then repeat using lossless-json in Node. Decode both texts with Python Decimal and compare values. Count collisions, rounding and underflow once per case. Exclude sign loss on zero and changes in spelling from the chart.

This tests the emitted decimal text. It cannot detect every in-memory approximation. Exact means numeric tokens survived, ignoring whitespace. Spelling includes changes such as 1.00 becoming 1. A collision means fewer distinct numeric values survived.

## Regression testing

The fixture pair [9007199254740992,9007199254740993] collapses under native JavaScript serialization. Its quoted counterpart stays distinct. Run npm test to verify all 24 cases against the recorded results. The versioned [study data](https://runvibekit.com/starter/research/1.0.0/json.json) identifies the reference runtimes.

## License

Code is available under [MIT](LICENSE). Original data and charts use [CC BY 4.0](DATA-LICENSE.md). Third-party dependencies retain their licenses.

[VibeKit developer tools](https://runvibekit.com/) · [Agent skills](https://github.com/Finnvineburg/vibekit-skills)
