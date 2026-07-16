// callback functions are those functions that are passed as an argument to another function 
// and are executed after some operation is completed.

// function getName(name) {
//     console.log(name);
//     
// }
// getName("Nabraj")

function getName(name, callback) {
    console.log(name);
    callback();
}
function bookEvent(callback){
    console.log("Booking an event");
    setTimeout(() => {
        console.log("Event booked successfully enjoy");
    }, 2000);
    callback();

    function notifyUser(){
    console.log("Notification process has started");
    setTimeout(() =>{

    console.log("User has been notified")
    }, 3000);
}
}

getName("Nabraj", bookEvent)

// console.log("Start of the program");
// let result;
// function AsynProgramming() {
// console.log("Inside the function");
// setTimeout(() => {
//     result = "Data received";
//     console.log(result);
// }, 1000);
// }
// console.log("Process ended");
// AsynProgramming();
