
// high order function and call back

// high order function are those that takes another function as a argument or return a  function
// high order function works with other functions as a data

// function checkNum(num , cb){
   

//     cb(num)
// }

// checkNum(2 , (result) => {
    
//     if(result % 2 === 0){
//         console.log(`the ${result} is even`);
//     }else{
//         console.log('please provide even number');
        
//     }
// })

function multiply(number){ // number = 2
    return (digit) => {
        return digit * number // digit = 3
    }
}

let result = multiply(2); // here the multiply function is save in result
console.log(result(3));



