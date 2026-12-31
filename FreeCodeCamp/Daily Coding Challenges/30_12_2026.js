function stringSum(str) {
  if (!isNaN(str)) return str;

  let count = 0;
  const length = str.length;
  
  let acc = '';
  
  for (let i = 0; i < length; i++) {
    let curr = str[i]

    if (!isNaN(curr)) {
      acc += curr 
      console.log("acc", acc)
    } else {
      if (acc.length > 0) count += parseInt(acc)
      console.log("count", count)
      acc = ''
    }
  }

  if (acc.length > 0) count += parseInt(acc)

  return count;
}
