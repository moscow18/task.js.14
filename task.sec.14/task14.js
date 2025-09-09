function removeDuplicates(arr) {
    const uniqueArr = [];
    for (let i = 0; i < arr.length; i++) {
        let found = false;
        for (let j = 0; j < uniqueArr.length; j++) {
            if (arr[i] === uniqueArr[j]) {
                found = true;
                break;
            }
        }
        if (!found) {
            uniqueArr.push(arr[i]);
        }
    }
    return uniqueArr;
}
    const arr = [1, 2, 2, 3, 1, 4];
console.log(removeDuplicates(arr)); 











function averageArray(arr) {
    if (arr.length === 0) return 0;
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return Math.round((sum / arr.length) * 100) / 100;
}


const arr2 = [10, 20, 30, 40];
console.log(averageArray(arr2));














function myFilter(arr, callback) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        if (callback(arr[i], i, arr)) {
            result.push(arr[i]);
        }
    }
    return result;
}


console.log(myFilter([1, 2, 3, 4], x => x > 2));












function isPalindrome(str) {
    const normalized = str.toLowerCase();
    let left = 0;
    let right = normalized.length - 1;
    while (left < right) {
        if (normalized[left] !== normalized[right]) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}


console.log(isPalindrome('racecar')); 












function fizzBuzzArray(n) {
    const result = [];
    for (let i = 1; i <= n; i++) {
        if (i % 15 === 0) {
            result.push('FizzBuzz');
        } else if (i % 3 === 0) {
            result.push('Fizz');
        } else if (i % 5 === 0) {
            result.push('Buzz');
        } else {
            result.push(i);
        }
    }
    return result;
}


console.log(fizzBuzzArray(10)); 













