//write a function that searches for an element in an array and returns the index, if the element is not present just return -1

// 1. function that takes element and array as arguments
// 2. searches whether that lement is there in array
// 3. if the element is present, return the index of element in an array
// 4. else, return -1

let arr = [4, 2, 0, 10, 8, 30];

function searchElementReturnIndex(arr, num) {
    for (let i = 0; i < arr.length; i++){
        if (arr[i] === num) {
            return i;
        }
    } 
    return -1;
}

console.log(searchElementReturnIndex(arr, 10)); //3