export interface IIs {
    twentyFive: () => boolean;
    roughly: {
        twentyFive: () => boolean;
    };
    within: (y: number) => {
        twentyFive: () => boolean;
    };
    squared: IIs;
    sum: IIs;
    half: IIs;
    not: IIs;
}
export declare function is(n: number | bigint | number[] | object | string): IIs;
interface IMake {
    number: () => number;
    string: (n?: boolean | null) => string;
    array: (n?: number | null) => number[];
    object: (n?: number | null) => {
        [key: number]: number;
    };
}
export declare function makeTwentyFive(): IMake;
export {};
