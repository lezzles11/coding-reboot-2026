let id: number = 5;
let firstName: string = "Danny";
let hasDog: boolean = true;

// union types
let age: string | number;
age = 26;
age = "26";

let person: (string | number | boolean)[] = ["Danny", 1, true];

// tuple (array with fixed size and known datatypes)
let school: [string, number, boolean] = ["HKIS", 1, true];

// objects must have correct properties and value types
let employee: {
  name: string;
  location: string;
  isProgrammer: boolean;
};
employee = {
  name: "Lesley",
  location: "UK",
  isProgrammer: true,
};


