enum Roles {
    Admin,
    Manager,
    QA,
    Developer,
    User
}

console.log(Roles.Admin);
console.log(Roles.Manager);
//console.log(Roles.QA);
console.log(Roles.Developer);
//console.log(Roles.User);

enum HTTPStatusCode{
    OK = 200,
    NotFound = 404,
    Server = 520
}

console.log(Roles);

let myRole : Roles = Roles.Developer;

function CanDeploy(role : Roles){
    //console.log(myRole)
}

function canDeploy(role : Roles){
    return role <= Roles.Manager;
}

console.log(CanDeploy(Roles.Admin));
console.log(CanDeploy(Roles.QA));
//console.log(CanDeploy(Roles.Tester));
console.log(Object.keys(Roles))


