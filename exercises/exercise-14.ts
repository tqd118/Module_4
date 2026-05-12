/*

Intro:

    For some unknown reason most of our developers left
    the company. We need to actively hire now.
    In the media we've read that companies that invent
    and publish new technologies attract more potential
    candidates. We need to use this opportunity and
    invent and publish some npm packages. Following the
    new trend of functional programming in JS we
    decided to develop a functional utility library.
    This will put us on the bleeding edge since we are
    pretty much sure no one else did anything similar.
    We also provided some jsdoc along with the
    functions, but it might sometimes be inaccurate.

Exercise:

    Provide proper typing for the specified functions.

Bonus:

    Could you please also refactor the code to reduce
    code duplication?
    You might need some excessive type casting to make
    it really short.

*/

/**
 * 2 arguments passed: returns a new array
 * which is a result of input being mapped using
 * the specified mapper.
 *
 * 1 argument passed: returns a function which accepts
 * an input and returns a new array which is a result
 * of input being mapped using original mapper.
 *
 * 0 arguments passed: returns itself.
 *
 * @param {Function} mapper
 * @param {Array} input
 * @return {Array | Function}
 */

interface SubMapFn<T, U> {
  (): SubMapFn<T, U>;
  (input: T[]): U[];
}

interface MapFn {
  (): MapFn;
  <T, U>(mapper: (item: T) => U): SubMapFn<T, U>;
  <T, U>(mapper: (item: T) => U, input: T[]): U[];
}

export const map: MapFn = <T, U>(mapper?: (item: T) => U, input?: T[]): any => {
    if (mapper === undefined) {
        return map;
    }

    if (input !== undefined) {
        return input.map(mapper);
    }

    const subMap: SubMapFn<T, U> = (input?: T[]): any => {
        if (input === undefined) {
            return subMap;
        }
        return input.map(mapper);
    };
    return subMap;
}

/**
 * 2 arguments passed: returns a new array
 * which is a result of input being filtered using
 * the specified filter function.
 *
 * 1 argument passed: returns a function which accepts
 * an input and returns a new array which is a result
 * of input being filtered using original filter
 * function.
 *
 * 0 arguments passed: returns itself.
 *
 * @param {Function} filterer
 * @param {Array} input
 * @return {Array | Function}
 */

interface SubFilterFn<T> {
    (): SubFilterFn<T>;
    (input: T[]): T[];
}

interface FilterFn {
    (): FilterFn;
    <T>(filterer: (item: T) => boolean): SubFilterFn<T>;
    <T>(filterer: (item: T) => boolean, input: T[]): T[];
}

export const filter: FilterFn = <T>(filterer?: (item: T) => boolean, input?: T[]): any => {
    if (filterer === undefined) {
        return filter;
    }

    if (input !== undefined) {
        return input.filter(filterer);
    }

    const subFiler: SubFilterFn<T> = (input?: T[]): any => {
        if (input === undefined) {
            return subFiler;
        }
        return input.filter(filterer);
    }
    return subFiler;
}

/**
 * 3 arguments passed: reduces input array it using the
 * specified reducer and initial value and returns
 * the result.
 *
 * 2 arguments passed: returns a function which accepts
 * input array and reduces it using previously specified
 * reducer and initial value and returns the result.
 *
 * 1 argument passed: returns a function which:
 *   * when 2 arguments is passed to the subfunction, it
 *     reduces the input array using specified initial
 *     value and previously specified reducer and returns
 *     the result.
 *   * when 1 argument is passed to the subfunction, it
 *     returns a function which expects the input array
 *     and reduces the specified input array using
 *     previously specified reducer and inital value.
 *   * when 0 argument is passed to the subfunction, it
 *     returns itself.
 *
 * 0 arguments passed: returns itself.
 *
 * @param {Function} reducer
 * @param {*} initialValue
 * @param {Array} input
 * @return {* | Function}
 */

interface SubReduceFn<T, U> {
    (): SubReduceFn<T, U>;
    (input: T[]): U;
};

interface PartialReduceFn<T, U> {
    (): PartialReduceFn<T, U>;
    (initialValue: U): SubReduceFn<T, U>;
    (initialValue: U, input: T[]): U;
};

interface ReduceFn {
    (): ReduceFn;
    <T, U>(reducer: (a: U, b: T) => U, initialValue: U, input: T[]): U;
    <T, U>(reducer: (a: U, b: T) => U, initialValue: U): SubReduceFn<T, U>;
    <T, U>(reducer: (a: U, b: T) => U): PartialReduceFn<T, U>;
};

export const reduce: ReduceFn = <T, U>(reducer?: (a: U, b: T) => U, initialValue?: U, input?: T[]): any => {
    if (reducer === undefined) {
        return reduce;
    }

    if (initialValue !== undefined && input !== undefined) {
        return input.reduce(reducer, initialValue);
    }

    if (initialValue !== undefined) {
        const subReduce: SubReduceFn<T, U> = (input?: T[]): any => {
            if (input === undefined) {
                return subReduce;
            }
            return input.reduce(reducer, initialValue);
        }

        return subReduce;
    }

    const partialReduce: PartialReduceFn<T, U> = (initialValue?: U, input?: T[]): any => {
        if (initialValue === undefined) {
            return partialReduce;
        }

        if (input === undefined) {
            const subReduce: SubReduceFn<T, U> = (input?: T[]): any => {
                if (input === undefined) {
                    return subReduce;
                }
                return input.reduce(reducer, initialValue);
            }

            return subReduce;
        }

        return input.reduce(reducer, initialValue);
    }
    
    return partialReduce;
};

/**
 * 2 arguments passed: returns sum of a and b.
 *
 * 1 argument passed: returns a function which expects
 * b and returns sum of a and b.
 *
 * 0 arguments passed: returns itself.
 *
 * @param {Number} a
 * @param {Number} b
 * @return {Number | Function}
 */

interface SubAddFn {
    (): SubAddFn
    (b: number): number;
}

interface AddFn {
    (): AddFn;
    (a: number): SubAddFn
    (a: number, b: number): number;
}

export const add: AddFn = (a?: number, b?: number): any => {
    if (a === undefined) {
        return add;
    }

    if (b !== undefined) {
        return a + b;
    }

    const subAdd: SubAddFn = (subB?: number): any => {
        if (subB === undefined) {
            return subAdd;
        }
        return a + subB;
    }

    return subAdd;
}

/**
 * 2 arguments passed: subtracts b from a and
 * returns the result.
 *
 * 1 argument passed: returns a function which expects
 * b and subtracts b from a and returns the result.
 *
 * 0 arguments passed: returns itself.
 *
 * @param {Number} a
 * @param {Number} b
 * @return {Number | Function}
 */

interface SubSubtractFn {
    (): SubSubtractFn
    (b: number): number;
}

interface SubtractFn {
    (): SubtractFn;
    (a: number): SubSubtractFn
    (a: number, b: number): number;
}

export const subtract: SubtractFn = (a?: number, b?: number): any => {
    if (a === undefined) {
        return subtract;
    }

    if (b !== undefined) {
        return a - b;
    }

    const subSubtract: SubSubtractFn = (subB?: number): any => {
        if (subB === undefined) {
            return subSubtract;
        }
        return a - subB;
    }

    return subSubtract;
}

/**
 * 2 arguments passed: returns value of property
 * propName of the specified object.
 *
 * 1 argument passed: returns a function which expects
 * propName and returns value of property propName
 * of the specified object.
 *
 * 0 arguments passed: returns itself.
 *
 * @param {Object} obj
 * @param {String} propName
 * @return {* | Function}
 */

interface SubPropFn<K extends string> {
    (): SubPropFn<K>;
    <T extends Record<K, any>>(obj: T): T[K];
}

interface PropFn {
    (): PropFn;
    <K extends string>(propName: K): SubPropFn<K>;
    <K extends string, T extends Record<K, any>>(propName: K, obj: T): T[K];
}

export const prop: PropFn = (propName?: string, obj?: any): any => {
    if (propName === undefined) {
        return prop;
    }

    if (obj !== undefined) {
        return obj[propName];
    }

    const subProp: SubPropFn<typeof propName> = (obj?: any): any => {
        if (obj === undefined) {
            return subProp;
        }

        return obj[propName];
    };

    return subProp;
};

/**
 * >0 arguments passed: expects each argument to be
 * a function. Returns a function which accepts the
 * same arguments as the first function. Passes these
 * arguments to the first function, the result of
 * the first function passes to the second function,
 * the result of the second function to the third
 * function... and so on. Returns the result of the
 * last function execution.
 *
 * 0 arguments passed: returns itself.
 *
 * TODO TypeScript
 *   * Should properly handle at least 5 arguments.
 *   * Should also make sure argument of the next
 *     function matches the return type of the previous
 *     function.
 *
 * @param {Function[]} functions
 * @return {*}
 */

export function pipe(): typeof pipe;
export function pipe<T extends any[], U>(
    fn1: (...args: T) => U
): (...args: T) => U;
export function pipe<T extends any[], U, A>(
    fn1: (...args: T) => U,
    fn2: (arg: U) => A
): (...args: T) => A;
export function pipe<T extends any[], U, A, B>(
    fn1: (...args: T) => U,
    fn2: (arg: U) => A,
    fn3: (arg: A) => B,
): (...args: T) => B;
export function pipe<T extends any[], U, A, B, C>(
    fn1: (...args: T) => U,
    fn2: (arg: U) => A,
    fn3: (arg: A) => B,
    fn4: (arg: B) => C,
): (...args: T) => C;
export function pipe<T extends any[], U, A, B, C, D>(
    fn1: (...args: T) => U,
    fn2: (arg: U) => A,
    fn3: (arg: A) => B,
    fn4: (arg: B) => C,
    fn5: (arg: C) => D,
): (...args: T) => D;

export function pipe(...functions: ((...args: any[]) => any)[]) {
    if (arguments.length === 0) {
        return pipe;
    }
    return function subFunction() {
        let nextArguments = Array.from(arguments);
        let result;
        for (const func of functions) {
            result = func(...nextArguments);
            nextArguments = [result];
        }
        return result;
    };
}



