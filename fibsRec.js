function fibsRec(n) {
  if(n <= 0) return [];
  if(n === 1) return[0];
  if(n === 2) return[1];

  const arr = fibsRec(n - 1);

  arr.push(Number(arr[arr.length - 1]) + Number(arr[arr.length - 2]));
  
  return arr;
}

// fibsRe(8);
console.log(fibsRec(8));
