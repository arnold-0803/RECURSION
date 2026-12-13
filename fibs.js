function fibs(arr) {
  if(arr <= 0) return [];

  const seq = [0, 1]

  for(let i = 2; i < arr; i++) {
    seq.push(seq[i - 1] + seq[i - 2]);
  }

  return seq.slice(0, arr);
}

console.log(fibs(5));
