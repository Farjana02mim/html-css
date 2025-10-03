/**

Ticket fare Calculator
    - Children (age < 10): free
    - Students get a 50% discount
    - Senior citizens (age >= 60) gets a 15% Discount
    - Otherwise Regular ticket fare 800 tk
*/

let age = 1;
const isStudent = false;
let fare = 800;
if(age<10)console.log('free');
else if(isStudent){
    fare *= 0.5;
    console.log(fare);
}
else if(age>=60){
    fare *= 0.85;
    console.log(fare);
}
else
    console.log(fare);