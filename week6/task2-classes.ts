class Book {
    title: string;
    author: string;

    constructor(title: string,  author: string) {
        this.title = title;
        this.author = author;
    }
    getInfo(): string{
        return `${this.title} by ${this.author}`;
    }
}

const myBook = new Book("The Outsiders", "Stephen King");
console.log(myBook.getInfo());

class LibraryMember {
    readonly memberId: string;
    private borrowedCount: number = 0;

     constructor(memberId: string) {
        this.memberId = memberId;
  }
   borrow(): void {
    if (this.borrowedCount >= 3) {
      console.log("Limit reached: you can borrow only 3 books");
    } else {
      this.borrowedCount++;
    }
  }
   getBorrowedCount(): number {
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
    constructor(public brand: string,  private price: number) {}

     priceAfterDiscount(percent: number): number {
        return this.price * (1 - percent / 100);
  }
}
const dellLaptop = new Laptop("Dell", 50000);
console.log(`3. ${dellLaptop.brand} after 10% discount: ${dellLaptop.priceAfterDiscount(10)}`);




class Result{
    private _score: number = 0;

    set score(value: number) {
    if (value < 0 || value > 100) {
      console.log(`4. Invalid score: ${value}`);
      return;
    }
    this._score = value;
  }

  get grade(): string {
    if (this._score >= 90) return "A";
    if (this._score >= 75) return "B";
    if (this._score >= 50) return "C";
    return "F";
  }
}

const studentResult = new Result();
studentResult.score = 120;
studentResult.score = 82;
console.log(`4. Grade: ${studentResult.grade}`);


class IdGenerator {
  static nextId: number = 1;

  static generate(): string {
    return `EMP-${IdGenerator.nextId++}`;
  }
}

console.log(IdGenerator.generate());
console.log(IdGenerator.generate()); 
console.log(IdGenerator.generate()); 



class Employee {
    constructor(public name: string, public salary: number) {

        describe(): string {
            return `${this.name} earns ₹${this.salary}`;
        }
    }
    class Manager extends Employee {
        constructor(name: string, salary: number, public teamSize: number) {
            super(name, salary); 
        }
        override describe(): string {
            return `${super.describe()} and manages ${this.teamSize} people`;
  }
}

const emp = new Employee("Ravi", 40000);
const mgr = new Manager("Meera", 90000, 5);
  