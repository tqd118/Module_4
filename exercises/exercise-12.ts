declare module 'stats' {
    export function getMaxIndex<T>(input: T[], comparator: (arg1: T, arg2: T) => number): number;
    export function getMaxElement<T>(input: T[], comparator: (arg1: T, arg2: T) => number): T | null;
    export function getMinIndex<T>(input: T[], comparator: (arg1: T, arg2: T) => number): number;
    export function getMinElement<T>(input: T[], comparator: (arg1: T, arg2: T) => number): T | null;
    export function getMedianIndex<T>(input: T[], comparator: (arg1: T, arg2: T) => number): number;
    export function getMedianElement<T>(input: T[], comparator: (arg1: T, arg2: T) => number): T | null;
    export function getAverageValue<T>(input: T[], getValue: (arg1: T) => number): number | null;
}
