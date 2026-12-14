"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 0] = "Up";
    Direction[Direction["Down"] = 1] = "Down";
    Direction[Direction["Left"] = 2] = "Left";
    Direction[Direction["Right"] = 3] = "Right";
})(Direction || (Direction = {}));
console.log(Direction.Up, Direction.Down, Direction.Left, Direction.Right);
var Priority;
(function (Priority) {
    Priority[Priority["Low"] = 1] = "Low";
    Priority[Priority["Medium"] = 2] = "Medium";
    Priority[Priority["High"] = 3] = "High";
})(Priority || (Priority = {}));
var HttpStatus;
(function (HttpStatus) {
    HttpStatus[HttpStatus["OK"] = 200] = "OK";
    HttpStatus[HttpStatus["NotFound"] = 404] = "NotFound";
    HttpStatus[HttpStatus["Server"] = 500] = "Server";
})(HttpStatus || (HttpStatus = {}));
console.log(Priority.Low, Priority.Medium, Priority.High, " | ", HttpStatus.NotFound);
console.log(Direction[2]);
const savedValue = 3;
console.log(`Saved value ${savedValue} means: ${Priority[savedValue]}`);
function isUrgent(priority) {
    return priority >= Priority.High;
}
console.log(isUrgent(Priority.Low));
console.log(isUrgent(Priority.High));
var OrderStaus;
(function (OrderStaus) {
    OrderStaus["Pending"] = "PENDING";
    OrderStaus["Shipped"] = "SHIPPED";
    OrderStaus["Delivered"] = "DELIVERED";
})(OrderStaus || (OrderStaus = {}));
let status = OrderStaus.Pending;
status = OrderStaus.Shipped;
console.log(status);
