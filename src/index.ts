const ONES = ['zero','one','two','three','four','five','six','seven','eight','nine',
  'ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const TENS = ['', '', 'twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];

function toNumber(str: string): number | null {
    const s = str.toLowerCase().replace(/[\s-]/g, '')
    if (s !== '' && !isNaN(Number(s))) return Number(s)

    const o = ONES.indexOf(s);
    if (o !== -1) return o;

    for (let t = 2; t < TENS.length; t++) {
        if (!s.startsWith(TENS[t])) continue;
        const rest = s.slice(TENS[t].length);
        if (rest === '') return t * 10;
        const u = ONES.indexOf(rest);
        if (u >= 1 && u <= 9) return t * 10 + u;
    }

    return null
}

function makeNumberArray(value: unknown): number[] | null {
    if (!Array.isArray(value)) return null;

    return value.map((item) => {
        if (typeof item === 'number' && !Number.isNaN(item)) return item;
        if (typeof item === 'bigint') return Number(item);
        if (typeof item === 'string') {
            const v = toNumber(item);
            return v === null ? 0 : v;
        }
        return 0;
    }); 
}

function square(n: unknown): number | number[] {
  if (typeof n === 'number' || typeof n === 'bigint') return Number(n) ** 2;
  if (typeof n === 'string') {
    const v = toNumber(n);
    return v === null ? NaN : v ** 2; // NaN은 어떤 비교에서도 false
  }

  const a = makeNumberArray(n);
  if (a !== null) return a.map((x) => x ** 2);
  return NaN;
}

function summ(n: unknown): number {
    if (typeof n === 'number') return n;
    if (typeof n === 'bigint') return Number(n);
    if (typeof n === 'string') {
        const v = toNumber(n);
        return v === null ? NaN : v;
    } 
    
    const a = makeNumberArray(n);
    if (a !== null) {
        return a.reduce((x, y) => x + y, 0);
    }

    return NaN
}

function halff(n: unknown): number | number[] {
    if (typeof n === 'number') return n / 2;
    if (typeof n === 'bigint') return Number(n) / 2;
    if (typeof n === 'string') {
        const v = toNumber(n);
        return v === null ? NaN : v / 2;
    } 

    const a = makeNumberArray(n);
    if (a !== null) return a.map((x) => x / 2);
    return NaN;
}

export interface IIs {
    twentyFive: () => boolean;
    roughly: {
        twentyFive: () => boolean;
    };
    within: (y: number) => { 
        twentyFive: () => boolean 
    };
    squared: IIs;
    sum: IIs;
    half: IIs;
    not: IIs;
}

export function is(n: number | bigint | number[] | object | string): IIs {
    const check: Partial<IIs> = {
        twentyFive: () => {
            if (typeof n === 'number') {
                return n === 25;
            } else if (Array.isArray(n)) {
                if (n.length !== 25 && n.length > 0) {
                    return n.every((num) => Number(num) === 25);
                }
                return n.length === 25;
            } else if (n !== null && typeof n === 'object') {
                return Object.keys(n).length === 25;
            } else if (typeof n === 'string') {
                const v = toNumber(n);
                return v === 25;
            } else if (typeof n === 'bigint') {
                return n === 25n;
            }
            return false;
        },
        roughly: {
            twentyFive: () => {
                if (typeof n === 'number' || typeof n === 'bigint') {
                    return n >= 24.5 && n <= 25.5;
                } else if (Array.isArray(n)) {
                    return n.length === 25 || n.every((num) => num >= 24.5 && num <= 25.5);
                } else if (n !== null && typeof n === 'object') {
                    return Object.keys(n).length >= 24 && Object.keys(n).length <= 26;
                } else if (typeof n === 'string') {
                    const v = toNumber(n);
                    return v !== null && v >= 24.5 && v <= 25.5;
                }
                return false;
            }
        },
        within: (y: number) => ({
            twentyFive: (): boolean => {
                if (typeof n === 'number') {
                    return n >= 25 - y && n <= 25 + y;
                } else if (Array.isArray(n)) {
                    return n.length >= 25 - y && n.length <= 25 + y || n.every((num) => num >= 25 - y && num <= 25 + y);
                } else if (n !== null && typeof n === 'object') {
                    return Object.keys(n).length >= 25 - y && Object.keys(n).length <= 25 + y;
                } else if (typeof n === 'string') {
                    const v = toNumber(n);
                    return v !== null && v >= 25 - y && v <= 25 + y;
                } else if (typeof n === 'bigint') {
                    return n >= 25 - y && n <= 25 + y;
                }
                return false;
            }
        }),
        get squared() {
            return is(square(n));
        },
        get sum() {
            return is(summ(n));
        },
        get half() {
            return is(halff(n));
        }
    };
    check.not = {
        twentyFive: () => !(check as IIs).twentyFive(),
        roughly: {
            twentyFive: () => !(check as IIs).roughly.twentyFive()
        },
        within: (y: number) => ({
            twentyFive: () => !(check as IIs).within(y).twentyFive()
        }),
        get squared() { return is(square(n)).not; },
        get sum() { return is(summ(n)).not; },
        get half() { return is(halff(n)).not; },
        not: check as IIs
    }
    return check as IIs;
}

interface IMake {
    number: () => number;
    string: (n?: boolean | null) => string;
    array: (n?: number | null) => number[];
    object: (n?: number | null) => { [key: number]: number };
}

export function makeTwentyFive(): IMake {
    const makeSome: IMake = {
        number: () => 25,
        string: (n?: boolean | null) => {
            if (n) {
                return '25';
            } else {
                return 'twentyfive';
            }
        },
        array: (n?: number | null) => {
            if (n) {
                return Array(n).fill(25);
            } else if (n === 0) {
                return [];
            } else {
                return Array(25).fill(25);
            }
        },
        object: (n?: number | null) => {
            const result: { [key: number]: number } = {};
            const count = n ? n : 25;
            for (let i = 1; i <= count; i++) {
                result[i] = 25;
            }
            return result;
        }
    }

    return makeSome;
}
