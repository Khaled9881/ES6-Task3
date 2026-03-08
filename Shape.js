export class Shape {
  constructor(name) {
    if (this.constructor === Shape)
      throw new Error("It can't be instantiated it is astract class");
    this.name = name;
  }

  area() {
    throw new Error("this method must be implemented");
  }

  perimeter() {
    throw new Error("this method must be implemented");
  }

  toString() {
    return `name: ${this.name}, Area: ${this.area()}, Parameter: ${this.perimeter()}`;
  }
}

// Ai helped me here to know the how to calculate area and paramete
export class Rectangle extends Shape {
  constructor(width, height) {
    super("Rectangle");
    this.width = width;
    this.height = height;
  }

  area() {
    return this.width * this.height;
  }

  perimeter() {
    return 2 * (this.width + this.height);
  }

  toString() {
    return `${super.toString()} (width: ${this.width}, height: ${this.height})`;
  }
}

export class Square extends Shape {
  constructor(side) {
    super("Square");
    this.side = side;
  }

  area() {
    return this.side ** 2;
  }

  perimeter() {
    return 4 * this.side;
  }

  toString() {
    return `${super.toString()} (side: ${this.side})`;
  }
}

export class Circle extends Shape {
  constructor(radius) {
    super("Circle");
    this.radius = radius;
  }

  area() {
    return Math.PI * this.radius ** 2;
  }

  perimeter() {
    return 2 * Math.PI * this.radius;
  }

  toString() {
    return `${super.toString()} (radius: ${this.radius.toFixed(2)})`;
  }
}

export let ss = 10;
