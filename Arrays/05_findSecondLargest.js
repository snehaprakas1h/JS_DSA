// write a function to find the second largest number in an array

// 1. write a function that takes an array as argument
// 2. create a variable that holds the largest and second largest element in an array
// 3. Iterate through the array - if the current variable is greater than the largest variable, update the largest number.
// 4. again check whether the current variable is lesser than the largest number and greater than the second largest number, update the second largest number.
// return the second largest number

let arr = [1, 3, 5, 6, 7, 8, 9, 10];
function secondLargestNumber(arr) {

    if (arr.length < 2) {
        console.log('Array should contain atleast 2 numbers');
    }

    let largest = arr[0];
    let secondLargest = arr[0];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > largest) {
            secondLargest = largest;
            largest = arr[i];
        } else if (arr[i] < largest && arr[i] < secondLargest) {
            secondLargest = arr[i];
        }
    }
    return secondLargest === -Infinity ? "No second largest number found" : secondLargest;
}

console.log(`Second largest number is ${secondLargestNumber(arr)}`);
// Second largest number is 9