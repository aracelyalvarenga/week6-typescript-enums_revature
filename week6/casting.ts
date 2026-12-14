const input : unknown = "Hello";
//telling TS that this value has this type
const len = (input as string).length    
//console.log(len)
//console.log(typeof input)
//console.log(typeof len)

const temp : unknown = "40";
const num = temp as number;
//console.log(typeof num);


const numOfTemp = Number(temp);
//console.log(typeof numOfTemp);

function shout(value : unknown) : string {
    if (typeof value === "string") return value.toUpperCase();
    else return "Not a string";
}

//console.log(shout(temp));
//console.log(shout("This is a string"));
//console.log(shout(numOfTemp));

const age = 25;
const newAge = age as unknown as string;
console.log(newAge);