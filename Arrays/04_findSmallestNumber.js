// write a function that returns the smallest number in an array

// 1. create a function that takes array as an argument
// 2. create a variable that stores the smallest number in an array
// 3. Iterate through the array and keep updating the variable when the current value is greater than the following number
// 4. once you complete navigating through the array return the variable


let arr = [5, 0, 7, 10, 8, 17, 1];

function findSmallestNumber(arr) {
    let smallest = Infinity;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < smallest) {
            smallest = arr[i];
        }
    }
    return smallest;
}

console.log(`Smallest number in an array is ${findSmallestNumber(arr)}`);
// Smallest number in an array is 0