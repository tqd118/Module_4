// TypeScript data types --------------------------------------------


const someString: string = "some text";
const someNumber: number = 2081;

interface Person {
    name: string;
    age: number;
}

const person: Person = {
    name: "Ivan",
    age: 18
}

const personObject = {
    name: "Kiril",
    age: 20
} as Person;

const personObjectWithoutAge = {
    name: "Kiril"
} as /*'as' is unsafe*/ Person;

// const personObjectWithoutAge = {
//     name: "Kiril"
// } satisfies Person;

// TypeScript error: 
// Does not satisfy the expected type.
// Property age is missing in type but required in type.

type someFn = (a: string) => string;
const myFn: someFn = (str) => {
    return str;
}

interface someFnSignature {
    (b: number): boolean;
}
const myFn2: someFnSignature = (num) => {
    return num > 10;
}

function repeatStr(str: string, count: number): string {
    return str.repeat(count)
}

// any
let variable: any = 123;
variable = "123";
variable = [];

const stringValue: string = variable;

// unknown
function processData(arg: unknown) {
    if (typeof arg == "string") {
        console.log(arg, "is a string");
    } else if (typeof arg == "number") {
        console.log(arg, "is a number");
    } else {
        console.log(`${arg} is "unknown" for ts, but it type is ${typeof arg}`);
    }
}

processData("some text"); // some text is a string
processData(123); // 123 is a number
processData(true); // true is "unknown" for ts, but it type is boolean
processData({a: 2}); // [object Object] is "unknown" for ts, but it type is object

// never
type stupidIntersection = string & number;

// void
function someFunc() {
    console.log("Hello World!");
}

const result = someFunc();


// Narrowing --------------------------------------------------------


// typeof narrowing
function printValue(value: string | number) {
    if (typeof value === "string") {
        console.log(value.toUpperCase());
    } else {
        console.log(value.toFixed(2));
    }
}

printValue("hello world"); // HELLO WORLD
printValue(10); // 10.00


// truthiness narrowing
function processInput(input: string | null | undefined) {
    if (!input) {
        console.log("No input provided");
        return;
    }
    console.log("Input length:", input.length);
}

processInput(null); // No input provided
processInput("text"); // Input length: 4


// equality narrowing
function compare(a: number | string, b: number | string) {
    if (a === b) {
        console.log("Values are equal:", a);
    } else {
        console.log("Values are different:", a, b);
    }
}

compare(10, 10); // Values are equal: 10
compare("10", 10); // Values differ: "10" 10


// in operator narrowing
interface User {
    name: string;
}

interface Admin {
    name: string;
    role: "admin";
}

function printUser(u: User | Admin) {
    if ("role" in u) {
        console.log("Admin:", u.name);
    } else {
        console.log("User:", u.name);
    }
}

printUser({ name: "Kiril"}); // User: Kiril
printUser({ name: "Ivan", role: "admin" }); // Admin: Ivan


// instanceof narrowing
class Car {
    drive() {
        console.log("Driving");
    }
}

class Bike {
    ride() {
        console.log("Riding");
    }
}

function useTransport(t: Car | Bike) {
    if (t instanceof Car) {
        t.drive();
    } else {
        t.ride();
    }
}

useTransport(new Car()); // Driving
useTransport(new Bike()); // Riding


// type predicate
function isString(value: unknown): value is string {
    return typeof value === "string";
}

function logIfString(v: unknown) {
    if (isString(v)) {
        console.log("String:", v.toUpperCase());
    } else {
        console.log("Not a string:", v);
    }
}

logIfString("hello"); // String: HELLO
logIfString(123); // Not a string: 123


// discriminated union
interface Square {
    kind: "square";
    size: number;
}

interface Rectangle {
    kind: "rectangle";
    width: number;
    height: number;
}

type Shape = Square | Rectangle;

function area(shape: Shape) {
    switch (shape.kind) {
        case "square":
            return shape.size * shape.size;
        case "rectangle":
            return shape.width * shape.height;
    }
}

console.log(area({ kind: "square", size: 4 })); // 16
console.log(area({ kind: "rectangle", width: 3, height: 5 })); // 15


// Enums ------------------------------------------------------------

// regular enum
enum Status {
    Pending,
    Success,
    Error
}

console.log(Status.Pending); // 0
console.log(Status[1]); // Success

/*
    compiled JS
    var Status;
    (function (Status) {
        Status[Status["Pending"] = 0] = "Pending";
        Status[Status["Success"] = 1] = "Success";
        Status[Status["Error"] = 2] = "Error";
    })(Status || (Status = {}));

    console.log(Status.Pending);
    console.log(Status[1]);
*/

// const enum 
const enum Direction {
    Up = "UP",
    Down = "DOWN"
}

const move = Direction.Up;
console.log(move); // "UP"

/*
    compiled JS
    const move = "UP";
    console.log(move);
*/


// const object
const Roles = {
    User: "USER",
    Admin: "ADMIN"
} as const;

type Role = typeof Roles[keyof typeof Roles];

function printRole(role: Role) {
    console.log("Role:", role);
}

printRole(Roles.User); // Role: USER
printRole(Roles.Admin); // Role: ADMIN

/*
    compiled JS
    const Roles = {
        User: "USER",
        Admin: "ADMIN"
    };

    function printRole(role) {
        console.log("Role:", role);
    }

    printRole(Roles.User);
    printRole(Roles.Admin);
*/


// Casting ----------------------------------------------------------


const value: unknown = "hello";
const strFromUnknown = value as string;

console.log(typeof strFromUnknown);

const x = "123" as unknown as number; // x is a string, but TS compiler think that is a number.


// Classes ----------------------------------------------------------


class User1 {
    constructor(public name: string, private age: number) {}

    getAge() {
        return this.age;
    }
}

const u = new User1("Ivan", 18);
console.log(u.getAge()); // 18

interface Phone {
    model: string;
    ring: () => void;
}

class Honor implements Phone {
    constructor (public model: string) {}
    ring() {
        console.log("phone ring");
    }
}

// Generic basics ---------------------------------------------------


interface typeWithGeneric<T> {
    someValue: string;
    data: T;
}

const generic: typeWithGeneric<Person> = {
    someValue: "dads",
    data: {
        name: "123",
        age: 12
    }
}

function getBack<T>(arg: T): T {
    if (typeof arg === "string") {
        return arg.toUpperCase() as T;
    }
    return arg;
}

const getStringBack = getBack<string>;

getBack(123);
getBack<string>("abc");
getStringBack("123");

class Generic<T> {
    constructor(public id: number,public data: T) {}
}

const genericObject = new Generic<User>(0, {name: "test user"})


// Utility types ----------------------------------------------------


interface window {
    id: string;
    title: string;
    class: string;
    pid: number;

    initialClass?: string;
    initialTitle?: string;
}

// all fields are optional
const windowWithAllOptionalFields: Partial<window> = {
    title: "kitty"
}

// all fields are required
const windowWithAllrequaredFields: Required<window> = {
    id: "55f932b91200",
    title: "typescript.ts - playground - VSCodium",
    class: "codium",
    pid: 6219,

    initialClass: "codium",
    initialTitle: "VSCodium"
}

// all fields are readonly (can't be modified)
const windowWithAllReadonly: Readonly<window> = {
    id: "55f932b90080",
    title: "sleep 1; hyprctl activewindow",
    class: "kitty",
    pid: 10188,
}