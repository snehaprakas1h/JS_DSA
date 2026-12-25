// write a function that returns the number of negative numbers in an array

// 1. write a function that takes array as an argument
// 2. add a variable to count the negative numbers in an array
// 3. loop through the array
// if the element is < 0 increase the count variable
// return the count variable

let arr = [1, -3, 4, -2, 5, -5, -1];

function countNegativeNumbers(arr) {
    let count = 0;
    for (let i = 0; i < arr.length; i++){
        if (arr[i] < 0) {
            count++;
        }
    }

    return count;
}

console.log(`Count of negative numbers in an array is ${countNegativeNumbers(arr)}`);
//Count of negative numbers in an array is 4