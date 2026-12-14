export {};

enum Direction{
    Up,
    Down,
    Left,
    Right = 3
}
console.log(Direction.Up, Direction. Down, Direction.Left, Direction.Right);

enum Priority{
    Low = 1, 
    Medium,
    High
}

enum HttpStatus{
    OK = 200,
    NotFound = 404,
    Server = 500
}
console.log(Priority.Low, Priority.Medium, Priority.High, " | ", HttpStatus.NotFound);

console.log(Direction[2]);

const savedValue: number = 3;
console.log(`Saved value ${savedValue} means: ${Priority[savedValue]}`);


function isUrgent(priority: Priority): boolean {
    return priority >= Priority.High;
} 
console.log(isUrgent(Priority.Low));
console.log(isUrgent(Priority.High));

enum OrderStaus {
    Pending = "PENDING",
    Shipped = "SHIPPED",
    Delivered = "DELIVERED"
}

let status: OrderStaus = OrderStaus.Pending;
status = OrderStaus.Shipped;
console.log(status);
