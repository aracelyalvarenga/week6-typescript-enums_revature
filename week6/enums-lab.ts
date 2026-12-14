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

enum OrderStatus {
    Pending = "PENDING",
    Shipped = "SHIPPED",
    Delivered = "DELIVERED"
}

let status: OrderStatus = OrderStatus.Pending;
status = OrderStatus.Shipped;
console.log(status);


function getMessage(s: OrderStatus): string {
    switch(s) {
        case OrderStatus.Pending:
        return "Your order is being prepared";
        case OrderStatus.Shipped:
        return "Your order is on the way";
        case OrderStatus.Delivered:
       return "Your order has arrived";

    }
}

console.log("7.", Object.values(OrderStatus));
console.log("7.", Object.keys(Direction));
console.log("7.", Object.keys(Direction).filter((key) => isNaN(Number(key))));

function toOrderStatus(input: string): OrderStatus | undefined {
  if ((Object.values(OrderStatus) as string[]).includes(input)) {
    return input as OrderStatus;
  }
  return undefined;
}

console.log("8.", toOrderStatus("DELIVERED"), toOrderStatus("LOST"));
