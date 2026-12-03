function removeElement(nums, val) {
  let length = 0;

  for (const number of nums) {
    if (number !== val) {
      nums[length] = number;
      length += 1;
    }
  }

  return length;
}

module.exports = removeElement;
