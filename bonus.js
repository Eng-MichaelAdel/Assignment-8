const RomanNumerals = ["I", "V", "X", "L", "C", "D", "M"];

const getvalue = (symbol) => {
  switch (symbol) {
    case "I":
      return 1;
    case "V":
      return 5;
    case "X":
      return 10;
    case "L":
      return 50;
    case "C":
      return 100;
    case "D":
      return 500;
    case "M":
      return 1000;
  }
};
var romanToInt = function (given_s) {
  // 1-convert string to array
  let s = [...given_s];

  // check the validation of the given Roman numerals
  const uniqueArrayOfs = [...new Set(s)];
  const valid = uniqueArrayOfs.every((num) => RomanNumerals.includes(num));
  if (!valid) {
    console.log("these symbols doesnt contain a valid Roman numerals ");
  }

  //   get the final value
  let nextSymbol = s[1];
  let result = 0;
  for (let i = 0; i < s.length; i++) {
    if ((s[i] === "I" && ["V", "X"].includes(nextSymbol)) || (s[i] === "X" && ["L", "C"].includes(nextSymbol)) || (s[i] === "C" && ["D", "M"].includes(nextSymbol))) {
      result += getvalue(nextSymbol) - getvalue(s[i]);
      i++;
    } else {
      result += getvalue(s[i]);
    }
    nextSymbol = s[i + 2];
    if (result > 3999) {
      console.log("error sum of values is greater than 3999");
      break;
    }
  }
  return result;
};
let s;
s = "III";
console.log(romanToInt(s));

s = "LVIII";
console.log(romanToInt(s));

s = "MCMXCIV";
console.log(romanToInt(s));


