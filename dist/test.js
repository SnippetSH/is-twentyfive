"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const node_assert_1 = require("node:assert");
const index_1 = require("./index");
let passed = 0;
let failed = 0;
function test(name, fn) {
    try {
        fn();
        passed++;
        console.log(`  ✓ ${name}`);
    }
    catch (e) {
        failed++;
        console.log(`  ✗ ${name}`);
        console.log(`    ${e.message.split('\n')[0]}`);
    }
}
function section(name) {
    console.log(`\n${name}`);
}
section('number');
test('25 is twentyFive', () => node_assert_1.strict.equal((0, index_1.is)(25).twentyFive(), true));
test('24 is not twentyFive', () => node_assert_1.strict.equal((0, index_1.is)(24).twentyFive(), false));
test('0x19 / 0b11001 / 0o31 / 2.5e1 are twentyFive', () => {
    node_assert_1.strict.equal((0, index_1.is)(0x19).twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(0b11001).twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(0o31).twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(2.5e1).twentyFive(), true);
});
test('NaN is not twentyFive', () => node_assert_1.strict.equal((0, index_1.is)(NaN).twentyFive(), false));
test('roughly: 24.5 ~ 25.5', () => {
    node_assert_1.strict.equal((0, index_1.is)(24.5).roughly.twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(25.5).roughly.twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(24.4).roughly.twentyFive(), false);
    node_assert_1.strict.equal((0, index_1.is)(25.6).roughly.twentyFive(), false);
});
test('within(2): 23 ~ 27', () => {
    node_assert_1.strict.equal((0, index_1.is)(23).within(2).twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(27).within(2).twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(22).within(2).twentyFive(), false);
    node_assert_1.strict.equal((0, index_1.is)(28).within(2).twentyFive(), false);
});
section('string');
test('digits', () => {
    node_assert_1.strict.equal((0, index_1.is)('25').twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(' 25 ').twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)('24').twentyFive(), false);
});
test('english words', () => {
    node_assert_1.strict.equal((0, index_1.is)('twentyfive').twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)('twenty-five').twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)('Twenty Five').twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)('TWENTY-FIVE').twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)('twenty-four').twentyFive(), false);
});
test('radix strings', () => {
    node_assert_1.strict.equal((0, index_1.is)('0x19').twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)('0b11001').twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)('0o31').twentyFive(), true);
});
test('empty / garbage strings are not twentyFive', () => {
    node_assert_1.strict.equal((0, index_1.is)('').twentyFive(), false);
    node_assert_1.strict.equal((0, index_1.is)('   ').twentyFive(), false);
    node_assert_1.strict.equal((0, index_1.is)('hello').twentyFive(), false);
    node_assert_1.strict.equal((0, index_1.is)('twentyfivee').twentyFive(), false);
});
test('roughly', () => {
    node_assert_1.strict.equal((0, index_1.is)('24.5').roughly.twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)('twenty-five').roughly.twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)('twenty-four').roughly.twentyFive(), false);
});
test('within respects y', () => {
    node_assert_1.strict.equal((0, index_1.is)('twenty-three').within(2).twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)('twenty-two').within(2).twentyFive(), false);
    node_assert_1.strict.equal((0, index_1.is)('27').within(2).twentyFive(), true);
});
section('bigint');
test('25n is twentyFive', () => {
    node_assert_1.strict.equal((0, index_1.is)(25n).twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(24n).twentyFive(), false);
});
test('roughly', () => {
    node_assert_1.strict.equal((0, index_1.is)(25n).roughly.twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(24n).roughly.twentyFive(), false);
});
test('within (integer and fractional y)', () => {
    node_assert_1.strict.equal((0, index_1.is)(27n).within(2).twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(28n).within(2).twentyFive(), false);
    node_assert_1.strict.equal((0, index_1.is)(25n).within(0.5).twentyFive(), true);
});
test('calling roughly does not change the value', () => {
    const c = (0, index_1.is)(25n);
    c.roughly.twentyFive();
    node_assert_1.strict.equal(c.twentyFive(), true);
});
section('array');
test('array of 25s', () => {
    node_assert_1.strict.equal((0, index_1.is)([25, 25, 25]).twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)([25, 24]).twentyFive(), false);
});
test('array of length 25', () => node_assert_1.strict.equal((0, index_1.is)(Array(25).fill(0)).twentyFive(), true));
test('empty array is not twentyFive', () => node_assert_1.strict.equal((0, index_1.is)([]).twentyFive(), false));
test('array of 25n', () => node_assert_1.strict.equal((0, index_1.is)([25n, 25n]).twentyFive(), true));
test('roughly / within', () => {
    node_assert_1.strict.equal((0, index_1.is)([24.6, 25.4]).roughly.twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)([23, 27]).within(2).twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)([22, 27]).within(2).twentyFive(), false);
});
section('object');
test('object with 25 keys', () => {
    node_assert_1.strict.equal((0, index_1.is)((0, index_1.makeTwentyFive)().object()).twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)({ a: 1 }).twentyFive(), false);
});
test('roughly: 24 ~ 26 keys', () => {
    node_assert_1.strict.equal((0, index_1.is)((0, index_1.makeTwentyFive)().object(24)).roughly.twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)((0, index_1.makeTwentyFive)().object(23)).roughly.twentyFive(), false);
});
test('null / undefined do not throw', () => {
    node_assert_1.strict.equal((0, index_1.is)(null).twentyFive(), false);
    node_assert_1.strict.equal((0, index_1.is)(null).roughly.twentyFive(), false);
    node_assert_1.strict.equal((0, index_1.is)(null).within(1).twentyFive(), false);
    node_assert_1.strict.equal((0, index_1.is)(undefined).twentyFive(), false);
    node_assert_1.strict.equal((0, index_1.is)(null).not.twentyFive(), true);
});
section('not');
test('not', () => {
    node_assert_1.strict.equal((0, index_1.is)(24).not.twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(25).not.twentyFive(), false);
});
test('not.not', () => {
    node_assert_1.strict.equal((0, index_1.is)(25).not.not.twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(24).not.not.roughly.twentyFive(), false);
});
test('not.roughly / not.within', () => {
    node_assert_1.strict.equal((0, index_1.is)(24).not.roughly.twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(24).not.within(2).twentyFive(), false);
});
section('squared');
test('5 squared', () => {
    node_assert_1.strict.equal((0, index_1.is)(5).squared.twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(-5).squared.twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(6).squared.twentyFive(), false);
});
test('4.9999 squared is roughly twentyFive', () => {
    node_assert_1.strict.equal((0, index_1.is)(4.9999).squared.twentyFive(), false);
    node_assert_1.strict.equal((0, index_1.is)(4.9999).squared.roughly.twentyFive(), true);
});
test('string / bigint / array', () => {
    node_assert_1.strict.equal((0, index_1.is)('five').squared.twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(5n).squared.twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)([5, -5]).squared.twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(['five', '5']).squared.twentyFive(), true);
});
test('within', () => node_assert_1.strict.equal((0, index_1.is)(5.09).squared.within(1).twentyFive(), true));
test('not.squared', () => {
    node_assert_1.strict.equal((0, index_1.is)(6).not.squared.twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(5).not.squared.twentyFive(), false);
    node_assert_1.strict.equal((0, index_1.is)(4.9999).not.squared.roughly.twentyFive(), false);
});
test('squared does not change the original value', () => {
    const c = (0, index_1.is)(5);
    c.squared.twentyFive();
    c.squared.twentyFive();
    node_assert_1.strict.equal(c.squared.twentyFive(), true);
    node_assert_1.strict.equal(c.twentyFive(), false);
});
test('squared.squared', () => node_assert_1.strict.equal((0, index_1.is)(Math.sqrt(5)).squared.squared.roughly.twentyFive(), true));
section('sum');
test('array sum', () => {
    node_assert_1.strict.equal((0, index_1.is)([10, 15]).sum.twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)([10, 14]).sum.twentyFive(), false);
    node_assert_1.strict.equal((0, index_1.is)(['ten', 'fifteen']).sum.twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)([10n, 15n]).sum.twentyFive(), true);
});
test('sum of a single value is itself', () => {
    node_assert_1.strict.equal((0, index_1.is)(25).sum.twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)('25').sum.twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(25n).sum.twentyFive(), true);
});
test('sum.roughly / not.sum', () => {
    node_assert_1.strict.equal((0, index_1.is)([10, 15.3]).sum.roughly.twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)([10, 15]).not.sum.twentyFive(), false);
});
section('half');
test('half', () => {
    node_assert_1.strict.equal((0, index_1.is)(50).half.twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)('fifty').half.twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(50n).half.twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)([50, 50]).half.twentyFive(), true);
});
test('not.half', () => {
    node_assert_1.strict.equal((0, index_1.is)(60).not.half.twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(50).not.half.twentyFive(), false);
});
test('chaining: [20, 30] sum → 50, half → 25', () => node_assert_1.strict.equal((0, index_1.is)([20, 30]).sum.half.twentyFive(), true));
test('chaining: 10 squared → 100, half → 50, half → 25', () => node_assert_1.strict.equal((0, index_1.is)(10).squared.half.half.twentyFive(), true));
section('makeTwentyFive');
test('number', () => node_assert_1.strict.equal((0, index_1.makeTwentyFive)().number(), 25));
test('string', () => {
    node_assert_1.strict.equal((0, index_1.makeTwentyFive)().string(true), '25');
    node_assert_1.strict.equal((0, index_1.makeTwentyFive)().string(false), 'twentyfive');
});
test('array', () => {
    node_assert_1.strict.deepEqual((0, index_1.makeTwentyFive)().array(), Array(25).fill(25));
    node_assert_1.strict.deepEqual((0, index_1.makeTwentyFive)().array(0), []);
    node_assert_1.strict.deepEqual((0, index_1.makeTwentyFive)().array(3), [25, 25, 25]);
});
test('object', () => {
    node_assert_1.strict.equal(Object.keys((0, index_1.makeTwentyFive)().object()).length, 25);
    node_assert_1.strict.equal(Object.keys((0, index_1.makeTwentyFive)().object(10)).length, 10);
});
test('everything made is twentyFive', () => {
    const m = (0, index_1.makeTwentyFive)();
    node_assert_1.strict.equal((0, index_1.is)(m.number()).twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(m.string(true)).twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(m.string(false)).twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(m.array()).twentyFive(), true);
    node_assert_1.strict.equal((0, index_1.is)(m.object()).twentyFive(), true);
});
console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0)
    process.exit(1);
