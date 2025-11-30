// enumerables.js
// Make this a module
export const Enumerable = {

  // my_each
  myEach(arr, callback) {
    for (let i = 0; i < arr.length; i++) {
      callback(arr[i], i, arr);
    }
    return arr[0]; // mimic Ruby return
  },

  // my_each_with_index
  myEachWithIndex(arr, callback) {
    for (let i = 0; i < arr.length; i++) {
      callback(arr[i], i);
    }
    return arr[0];
  },

  // my_select
  mySelect(arr, callback) {
    const newArr = [];
    for (let i = 0; i < arr.length; i++) {
      if (callback(arr[i])) {
        newArr.push(arr[i]);
      }
    }
    return newArr;
  },

  // my_all?
  myAll(arr, callback) {
    for (let i = 0; i < arr.length; i++) {
      if (!callback(arr[i])) return false;
    }
    return true;
  },

  // my_any?
  myAny(arr, callback) {
    for (let i = 0; i < arr.length; i++) {
      if (callback(arr[i])) return true;
    }
    return false;
  },

  // my_none?
  myNone(arr, callback) {
    for (let i = 0; i < arr.length; i++) {
      if (callback(arr[i])) return false;
    }
    return true;
  },

  // my_count
  myCount(arr, val, callback) {
    let count = 0;
    if (callback) {
      for (let i = 0; i < arr.length; i++) {
        if (callback(arr[i])) count++;
      }
    } else if (val !== undefined) {
      for (let i = 0; i < arr.length; i++) {
        if (arr[i] === val) count++;
      }
    } else {
      count = arr.length;
    }
    return count;
  },

  // my_map
  myMap(arr, callback) {
    if (!callback) return [...arr];
    const result = [];
    for (let i = 0; i < arr.length; i++) {
      result.push(callback(arr[i]));
    }
    return result;
  },

  // my_inject
  myInject(arr, startVal, callbackOrSymbol) {
    let result;
    let callback;

    // If a function (block) is given
    if (typeof startVal === 'function') {
      callback = startVal;
      result = arr[0];
      for (let i = 1; i < arr.length; i++) {
        result = callback(result, arr[i]);
      }
      return result;
    }

    // If symbol/string is given
    if (typeof callbackOrSymbol === 'function') {
      callback = callbackOrSymbol;
      result = startVal !== undefined ? startVal : arr[0];
      let startIndex = startVal !== undefined ? 0 : 1;
      for (let i = startIndex; i < arr.length; i++) {
        result = callback(result, arr[i]);
      }
      return result;
    }

    // If symbol string like '*' or '+'
    const operation = callbackOrSymbol;
    result = startVal !== undefined ? startVal : arr[0];
    let startIndex = startVal !== undefined ? 0 : 1;

    for (let i = startIndex; i < arr.length; i++) {
      switch (operation) {
        case '+':
          result += arr[i];
          break;
        case '*':
          result *= arr[i];
          break;
        default:
          throw new Error('Unsupported symbol for myInject');
      }
    }

    return result;
  }
};
