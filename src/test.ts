import { strict as assert } from 'node:assert';
import { is, makeTwentyFive } from './index';

let passed = 0;
let failed = 0;

function test(name: string, fn: () => void) {
    try {
        fn();
        passed++;
        console.log(`  ✓ ${name}`);
    } catch (e) {
        failed++;
        console.log(`  ✗ ${name}`);
        console.log(`    ${(e as Error).message.split('\n')[0]}`);
    }
}

function section(name: string) {
    console.log(`\n${name}`);
}

section('number');
test('25 is twentyFive', () => assert.equal(is(25).twentyFive(), true));
test('24 is not twentyFive', () => assert.equal(is(24).twentyFive(), false));
test('0x19 / 0b11001 / 0o31 / 2.5e1 are twentyFive', () => {
    assert.equal(is(0x19).twentyFive(), true);
    assert.equal(is(0b11001).twentyFive(), true);
    assert.equal(is(0o31).twentyFive(), true);
    assert.equal(is(2.5e1).twentyFive(), true);
});
test('NaN is not twentyFive', () => assert.equal(is(NaN).twentyFive(), false));
test('roughly: 24.5 ~ 25.5', () => {
    assert.equal(is(24.5).roughly.twentyFive(), true);
    assert.equal(is(25.5).roughly.twentyFive(), true);
    assert.equal(is(24.4).roughly.twentyFive(), false);
    assert.equal(is(25.6).roughly.twentyFive(), false);
});
test('within(2): 23 ~ 27', () => {
    assert.equal(is(23).within(2).twentyFive(), true);
    assert.equal(is(27).within(2).twentyFive(), true);
    assert.equal(is(22).within(2).twentyFive(), false);
    assert.equal(is(28).within(2).twentyFive(), false);
});

section('string');
test('digits', () => {
    assert.equal(is('25').twentyFive(), true);
    assert.equal(is(' 25 ').twentyFive(), true);
    assert.equal(is('24').twentyFive(), false);
});
test('english words', () => {
    assert.equal(is('twentyfive').twentyFive(), true);
    assert.equal(is('twenty-five').twentyFive(), true);
    assert.equal(is('Twenty Five').twentyFive(), true);
    assert.equal(is('TWENTY-FIVE').twentyFive(), true);
    assert.equal(is('twenty-four').twentyFive(), false);
});
test('radix strings', () => {
    assert.equal(is('0x19').twentyFive(), true);
    assert.equal(is('0b11001').twentyFive(), true);
    assert.equal(is('0o31').twentyFive(), true);
});
test('empty / garbage strings are not twentyFive', () => {
    assert.equal(is('').twentyFive(), false);
    assert.equal(is('   ').twentyFive(), false);
    assert.equal(is('hello').twentyFive(), false);
    assert.equal(is('twentyfivee').twentyFive(), false);
});
test('roughly', () => {
    assert.equal(is('24.5').roughly.twentyFive(), true);
    assert.equal(is('twenty-five').roughly.twentyFive(), true);
    assert.equal(is('twenty-four').roughly.twentyFive(), false);
});
test('within respects y', () => {
    assert.equal(is('twenty-three').within(2).twentyFive(), true);
    assert.equal(is('twenty-two').within(2).twentyFive(), false);
    assert.equal(is('27').within(2).twentyFive(), true);
});

section('bigint');
test('25n is twentyFive', () => {
    assert.equal(is(25n).twentyFive(), true);
    assert.equal(is(24n).twentyFive(), false);
});
test('roughly', () => {
    assert.equal(is(25n).roughly.twentyFive(), true);
    assert.equal(is(24n).roughly.twentyFive(), false);
});
test('within (integer and fractional y)', () => {
    assert.equal(is(27n).within(2).twentyFive(), true);
    assert.equal(is(28n).within(2).twentyFive(), false);
    assert.equal(is(25n).within(0.5).twentyFive(), true);
});
test('calling roughly does not change the value', () => {
    const c = is(25n);
    c.roughly.twentyFive();
    assert.equal(c.twentyFive(), true);
});

section('array');
test('array of 25s', () => {
    assert.equal(is([25, 25, 25]).twentyFive(), true);
    assert.equal(is([25, 24]).twentyFive(), false);
});
test('array of length 25', () => assert.equal(is(Array(25).fill(0)).twentyFive(), true));
test('empty array is not twentyFive', () => assert.equal(is([]).twentyFive(), false));
test('array of 25n', () => assert.equal(is([25n, 25n] as unknown as number[]).twentyFive(), true));
test('roughly / within', () => {
    assert.equal(is([24.6, 25.4]).roughly.twentyFive(), true);
    assert.equal(is([23, 27]).within(2).twentyFive(), true);
    assert.equal(is([22, 27]).within(2).twentyFive(), false);
});

section('object');
test('object with 25 keys', () => {
    assert.equal(is(makeTwentyFive().object()).twentyFive(), true);
    assert.equal(is({ a: 1 }).twentyFive(), false);
});
test('roughly: 24 ~ 26 keys', () => {
    assert.equal(is(makeTwentyFive().object(24)).roughly.twentyFive(), true);
    assert.equal(is(makeTwentyFive().object(23)).roughly.twentyFive(), false);
});
test('null / undefined do not throw', () => {
    assert.equal(is(null as unknown as object).twentyFive(), false);
    assert.equal(is(null as unknown as object).roughly.twentyFive(), false);
    assert.equal(is(null as unknown as object).within(1).twentyFive(), false);
    assert.equal(is(undefined as unknown as object).twentyFive(), false);
    assert.equal(is(null as unknown as object).not.twentyFive(), true);
});

section('not');
test('not', () => {
    assert.equal(is(24).not.twentyFive(), true);
    assert.equal(is(25).not.twentyFive(), false);
});
test('not.not', () => {
    assert.equal(is(25).not.not.twentyFive(), true);
    assert.equal(is(24).not.not.roughly.twentyFive(), false);
});
test('not.roughly / not.within', () => {
    assert.equal(is(24).not.roughly.twentyFive(), true);
    assert.equal(is(24).not.within(2).twentyFive(), false);
});

section('squared');
test('5 squared', () => {
    assert.equal(is(5).squared.twentyFive(), true);
    assert.equal(is(-5).squared.twentyFive(), true);
    assert.equal(is(6).squared.twentyFive(), false);
});
test('4.9999 squared is roughly twentyFive', () => {
    assert.equal(is(4.9999).squared.twentyFive(), false);
    assert.equal(is(4.9999).squared.roughly.twentyFive(), true);
});
test('string / bigint / array', () => {
    assert.equal(is('five').squared.twentyFive(), true);
    assert.equal(is(5n).squared.twentyFive(), true);
    assert.equal(is([5, -5]).squared.twentyFive(), true);
    assert.equal(is(['five', '5']).squared.twentyFive(), true);
});
test('within', () => assert.equal(is(5.09).squared.within(1).twentyFive(), true));
test('not.squared', () => {
    assert.equal(is(6).not.squared.twentyFive(), true);
    assert.equal(is(5).not.squared.twentyFive(), false);
    assert.equal(is(4.9999).not.squared.roughly.twentyFive(), false);
});
test('squared does not change the original value', () => {
    const c = is(5);
    c.squared.twentyFive();
    c.squared.twentyFive();
    assert.equal(c.squared.twentyFive(), true);
    assert.equal(c.twentyFive(), false);
});
test('squared.squared', () => assert.equal(is(Math.sqrt(5)).squared.squared.roughly.twentyFive(), true));

section('sum');
test('array sum', () => {
    assert.equal(is([10, 15]).sum.twentyFive(), true);
    assert.equal(is([10, 14]).sum.twentyFive(), false);
    assert.equal(is(['ten', 'fifteen']).sum.twentyFive(), true);
    assert.equal(is([10n, 15n] as unknown as number[]).sum.twentyFive(), true);
});
test('sum of a single value is itself', () => {
    assert.equal(is(25).sum.twentyFive(), true);
    assert.equal(is('25').sum.twentyFive(), true);
    assert.equal(is(25n).sum.twentyFive(), true);
});
test('sum.roughly / not.sum', () => {
    assert.equal(is([10, 15.3]).sum.roughly.twentyFive(), true);
    assert.equal(is([10, 15]).not.sum.twentyFive(), false);
});

section('half');
test('half', () => {
    assert.equal(is(50).half.twentyFive(), true);
    assert.equal(is('fifty').half.twentyFive(), true);
    assert.equal(is(50n).half.twentyFive(), true);
    assert.equal(is([50, 50]).half.twentyFive(), true);
});
test('not.half', () => {
    assert.equal(is(60).not.half.twentyFive(), true);
    assert.equal(is(50).not.half.twentyFive(), false);
});
test('chaining: [20, 30] sum → 50, half → 25', () => assert.equal(is([20, 30]).sum.half.twentyFive(), true));
test('chaining: 10 squared → 100, half → 50, half → 25', () => assert.equal(is(10).squared.half.half.twentyFive(), true));

section('makeTwentyFive');
test('number', () => assert.equal(makeTwentyFive().number(), 25));
test('string', () => {
    assert.equal(makeTwentyFive().string(true), '25');
    assert.equal(makeTwentyFive().string(false), 'twentyfive');
});
test('array', () => {
    assert.deepEqual(makeTwentyFive().array(), Array(25).fill(25));
    assert.deepEqual(makeTwentyFive().array(0), []);
    assert.deepEqual(makeTwentyFive().array(3), [25, 25, 25]);
});
test('object', () => {
    assert.equal(Object.keys(makeTwentyFive().object()).length, 25);
    assert.equal(Object.keys(makeTwentyFive().object(10)).length, 10);
});
test('everything made is twentyFive', () => {
    const m = makeTwentyFive();
    assert.equal(is(m.number()).twentyFive(), true);
    assert.equal(is(m.string(true)).twentyFive(), true);
    assert.equal(is(m.string(false)).twentyFive(), true);
    assert.equal(is(m.array()).twentyFive(), true);
    assert.equal(is(m.object()).twentyFive(), true);
});

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);
