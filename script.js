//Proxy ++++++++++++++++++++++++++++++++++++

const target = {};
const handler = {
  set: function (obj, prop, value) {
    if (prop == "name") {
      if (typeof value !== "string" || value.length !== 7)
        throw new TypeError("name must be string of 7 charachters");
    } else if (prop == "address") {
      if (typeof value !== "string")
        throw new TypeError("address must be of string value");
    } else if (prop == "age") {
      if (!typeof value === Number || !(value >= 25 && value <= 60))
        throw new RangeError("age must be between 25 and 60.");
    } else {
      throw new Error(`Property '${prop}' is not allowed`);
    }
    obj[prop] = value;
    return true;
  },
};

const khaled = new Proxy(target, handler);

try {
  //   khaled.age = 50;
  //   khaled.name = "khaled1";
  //   khaled.address = true;
  // khaled.address = 6568;
} catch (error) {
  console.log(console.error(error.message));
}

///////

//+++++++++++++++++++++++++++++++++++++++
//2) Using ES6 new Syntax & features:
import * as All from "./Shape.js";
const Shapes = [new All.Rectangle(3, 6), new All.Square(8), new All.Circle(4)];
Shapes.forEach((shape) => console.log(shape.toString()));
// Generator +++++++++++++++++++++++++

//a
// function* GenA(a) {
//   let ar = [];
//   ar.push(0);
//   ar.push(1);
//   for (let i = 2; i < a; i++) {
//     ar.push(ar[i - 1] + ar[i - 2]);
//   }

//   for (const element of ar) {
//     yield element;
//   }
// }

// let resA = GenA(10);
// for (const element of resA) {
//   console.log(element);
// }

//Another Approach
function* GenA(a) {
  let a1 = 1,
    a2 = 0;
  yield 0;
  yield 1;
  for (let i = 2; i < a; i++) {
    yield a1 + a2;
    [a1, a2] = [a1 + a2, a1];
  }
}

let resA = GenA(10);
for (const element of resA) {
  console.log(element);
}
//
//++++++++++++++++++++++++++++++++++++++++++++++++
//B
function* GenB(b) {
  let a1 = 1,
    a2 = 0;
  yield 0;
  yield 1;
  if (b === 1) return;
  while (true) {
    [a1, a2] = [a1 + a2, a1];
    if (a1 >= b) break;
    yield a1;
  }
}

let resB = GenB(50);
for (const element of resB) {
  console.log(element);
}
//  Iterator +++++++++++++++++++++++++++++++++++++++++++

const ob = {
  name: "khaled",
  age: 22,
  addrees: "cairo",
  Male: true,
  profession: "plumber",
  [Symbol.iterator]() {
    const keys = Object.keys(this);
    let index = 0;
    return {
      next: (_) => {
        if (index < keys.length)
          return { value: [keys[index], this[keys[index++]]], done: false };
        else return { value: undefined, done: true };
      },
    };
  },
};

for (const element of ob) {
  console.log(element);
}
