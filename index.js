// Q-1.  Write a program that find out the product of the elements.
// let arr = [5,1,2,3,4,5]
// let product= 1;
// for(let i = 0; i<arr.length; i++){
//     product *= arr[i];
// }
// console.log(product);

//Find the sum of the elements of array
// let arr1 = [5,1,2,3,4,5]
// let sum = 0;
// for(let i = 0; i<arr1.length; i++){
//     sum += arr1[i];
// }
// console.log(sum);

//Find the occurences count of the elements of array
// let arr2 = [4,3,3,3,1,2]
// let count = 0;
// for(let i = 0; i<arr2.length; i++){
//    if(arr2[i] == 3){
//         count++;
//     }
// }
// console.log(count);

//Find the sum of odd and even numbers in the array
// let arr1 = [7,1,2,3,4,5,6,7]
// let arr2 = [];
// let sum2 = 0;
// let arr3 = [];
// let sum3 = 0;
// for(let i = 0; i<arr1.length; i++){
//     if(arr1[i] % 2 == 0){
//         arr2.push(arr1[i]);
//         sum2 += arr1[i];
//     }
//     else{
//         arr3.push(arr1[i]);
//         sum3 += arr1[i];
//     }
// }
// console.log(arr2);
// console.log(sum2);
// console.log(arr3);
// console.log(sum3);

//Find whether the numberis persent in the array
// let arr4 = [7,1,2,3,4,5,6,7]
// for(let i = 0; i<arr4.length; i++){
//     if(arr4[i] == 3){
//         console.log("Yes");
//     }
//     else{
//         console.log("No");
//     }
// }


let arr4 = [7,1,2,3,4,5,6,7];
let found = false;

for (let i = 0; i < arr4.length; i++) {
    if (arr4[i] == 3) {
        found = true;
        break;   // stop the loop once found
    }
}

if (found) {
    console.log("Yes");
} else {
    console.log("No");
}



// You are given an array A containing the age of persons in your locality, and your task is to find and return an array 
// containing the age of persons that are over 18(18 included).

// let age = [12, 5, 10, 20, 18, 30, 61, 23, 54]
// let adult = [];
// for(let i = 0; i<age.length; i++){
//     if(age[i] >= 18){
//         adult.push(age[i]);
//     }
// }
// console.log(adult);


// You are given an array A containing the maths marks of students in your class, and your task is to determine if all the 
// students pass in your class or not. A student is declared pass if his maths marks are greater than or equal to 32. 
// If all the students pass in your class, return "YES" (without quotes); otherwise, return "NO" (without quotes). 

let marks = [7, 13, 89, 45, 98, 67, 45, 54]
for(let i = 0; i<marks.length; i++){
    if(marks[i] >= 32){
        console.log("Yes, All students passed the exam.");
    }
    else{
        console.log("No");
        
    }
}


// Unique color shirt

// let wardrobe = [6, 3, 2, 4, 1, 2, 3];
// for(let i = 0; i<=wardrobe.length; i++){
//     for(let j = 0; j<=wardrobe.length; j++){
//         if(wardrobe[i] == wardrobe[j]){
//             wardrobe.splice(wardrobe[i])
//     }
//     }
// }    
// console.log(wardrobe);


// 



// // Q1. Write a JavaScript program to construct the following pattern, using a nested for loop.
// //       * 
// //       * * 
// //       * * *  
// //       * * * *
// //       * * * * *
// let i;
// for(i=1; i<j; i++){
// }



// // Q2. Iterate through all numbers from 1 to 45. Print the following:

// //    For multiples of 3 print “Fizz”
// //    For multiples of 5 print “Buzz”
// //    For multiples of 3 and 5 print “FizzBuzz”
// let n = 45;
// for(let i = 1; i<=n; i++){
//     if(i % 3 == 0 && i % 5 == 0){
//         console.log("FizzBuzz");
//     }
//     else if(i % 3 == 0){
//         console.log("Fizz");
//     }
//     else if(i % 5 == 0){
//         console.log("Buzz");
//     }
//     else{
//         console.log(i);
        
//     }
// }

// // Q3. Calculate the sum of all the numbers in the following array

// let numbersArray = [1,13,22,123,49]
// let sum = 0;
// for(let i = 0; i<numbersArray.length; i++){
//     sum += numbersArray[i];
// }
// console.log(sum);


// // Q4.Get the sum of two arrays…actually the sum of all their elements.
// // P.S. Each array includes only integer numbers. Output is a number too.
// //  Example output: 
// //  276 + 351 = 627

// let arr_1 = [3, 5, 22, 5,  7,  2,  45, 75, 89, 21, 2]; 
// let arr_2 = [9, 2, 42, 55, 71, 22, 4,  5,  90, 25, 26]; 

// let sum1 = 0;
// let sum2 = 0;
// for(let i = 0; i<arr_1.length; i++){
//         sum1 += arr_1[i];
//     }
// for(let i = 0; i<arr_2.length; i++){
//         sum2 += arr_2[i];
//     }
// let res = sum1 + sum2;
// console.log(`${sum1} + ${sum2} = ${res}`);



// // Q5.Using a for loop output the elements in reverse order


// //   Example output: 
// //   true 3.5  be  false cannot  true 9 what 43 OR each item   on a new line
// let arr = [43, "what", 9, true, "cannot", false, "be", 3, true];
// let new_arr = [];
// for(let i = 0; i<new_arr.length; i++){

// }