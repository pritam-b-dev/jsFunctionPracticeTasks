// ### Task-4
// Write a function called count_zero() which will take a binary string (Binary string is a string which is consist of only 0 and 1) as parameter and count how many 0’s are there in that string.

const str = "0101010101";
function count_zero(binaryString) {
  let count = 0;
  for (let val of binaryString) {
    if (val === "0") {
      count = count + 1;
    }
  }
  return count;
}

const res = count_zero(str);
console.log("total number of zero in string", res);
