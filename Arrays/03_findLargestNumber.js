// write a function that returns the largest number in an array

// 1. create a function that takes array as an argument
// 2. create a variable that stores the largest number in an array
// 3. Iterate through the array and keep updating the variable when the current value is lesser than the following number
// 4. once you complete navigating through the array return the variable


let arr = [5, 0, 7, 10, 8, 17, 1];

function findLargestNumber(arr) {
    let largest = -Infinity;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > largest) {
            largest = arr[i];
        }
    }
    return largest;
}

console.log(`Largest number in an array is ${findLargestNumber(arr)}`);
//Largest number in an array is 17