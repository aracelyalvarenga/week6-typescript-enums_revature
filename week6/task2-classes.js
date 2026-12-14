"use strict";
class Book {
    title;
    author;
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }
    getInfo() {
        return `${this.title} by ${this.author}`;
    }
}
const myBook = new Book("The Outsiders", "Stephen King");
console.log(myBook.getInfo());
class LibraryMember {
    memberId;
    borrowedCount = 0;
    constructor(memberId) {
        this.memberId = memberId;
    }
    borrow() {
        if (this.borrowedCount >= 3) {
            console.log("Limit reached: you can borrow only 3 books");
        }
        else {
            this.borrowedCount++;
        }
    }
    getBorrowedCount() {
        return this.borrowedCount;
    }
}
const member = new LibraryMember("M001");
member.borrow();
member.borrow();
member.borrow();
member.borrow();
console.log(member.getBorrowedCount());
class Laptop {
    brand;
    price;
    constructor(brand, price) {
        this.brand = brand;
        this.price = price;
    }
    priceAfterDiscount(percent) {
        return this.price * (1 - percent / 100);
    }
}
const dellLaptop = new Laptop("Dell", 50000);
console.log(`3. ${dellLaptop.brand} after 10% discount: ${dellLaptop.priceAfterDiscount(10)}`);
class Result {
    _score = 0;
    set score(value) {
        if (value < 0 || value > 100) {
            console.log(`4. Invalid score: ${value}`);
            return;
        }
        this._score = value;
    }
    get grade() {
        if (this._score >= 90)
            return "A";
        if (this._score >= 75)
            return "B";
        if (this._score >= 50)
            return "C";
        return "F";
    }
}
const studentResult = new Result();
studentResult.score = 120;
studentResult.score = 82;
console.log(`4. Grade: ${studentResult.grade}`);
class IdGenerator {
    static nextId = 1;
    static generate() {
        return `EMP-${IdGenerator.nextId++}`;
    }
}
console.log(IdGenerator.generate());
console.log(IdGenerator.generate());
console.log(IdGenerator.generate());
class Employee {
    name;
    salary;
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
        describe();
        string;
        {
            return `${this.name} earns ₹${this.salary}`;
        }
    }
}
class Manager extends Employee {
    teamSize;
    constructor(name, salary, teamSize) {
        super(name, salary);
        this.teamSize = teamSize;
    }
    describe() {
        return `${super.describe()} and manages ${this.teamSize} people`;
    }
}
const emp = new Employee("Ravi", 40000);
const mgr = new Manager("Meera", 90000, 5);
