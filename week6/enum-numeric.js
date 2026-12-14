"use strict";
var Roles;
(function (Roles) {
    Roles[Roles["Admin"] = 0] = "Admin";
    Roles[Roles["Manager"] = 1] = "Manager";
    Roles[Roles["QA"] = 2] = "QA";
    Roles[Roles["Developer"] = 3] = "Developer";
    Roles[Roles["User"] = 4] = "User";
})(Roles || (Roles = {}));
console.log(Roles.Admin);
console.log(Roles.Manager);
//console.log(Roles.QA);
console.log(Roles.Developer);
//console.log(Roles.User);
var HTTPStatusCode;
(function (HTTPStatusCode) {
    HTTPStatusCode[HTTPStatusCode["OK"] = 200] = "OK";
    HTTPStatusCode[HTTPStatusCode["NotFound"] = 404] = "NotFound";
    HTTPStatusCode[HTTPStatusCode["Server"] = 520] = "Server";
})(HTTPStatusCode || (HTTPStatusCode = {}));
console.log(Roles);
let myRole = Roles.Developer;
function CanDeploy(role) {
    //console.log(myRole)
}
function canDeploy(role) {
    return role <= Roles.Manager;
}
console.log(CanDeploy(Roles.Admin));
console.log(CanDeploy(Roles.QA));
//console.log(CanDeploy(Roles.Tester));
console.log(Object.keys(Roles));
