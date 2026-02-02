// ### Task-3
// Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values.

// ---

function make_avg(arr, size) {
  console.log("the array size is:", size);

  let sum = 0;
  for (val of arr) {
    sum += val;
  }
  const avg = sum / 2;
  return avg;
}

const arrNums = [1, 2, 3, 4];

res = make_avg(arrNums, arrNums.length);
console.log("the average of those values", res);
