export function maxWindowSum(nums: readonly number[], k: number): number | null {
  if(k < 1 || k > nums.length || !Number.isInteger(k)) return null;

  let best = -Infinity;
  let sum = 0;

  for (let i = 0; i < nums.length; i++) {
    sum += nums[i]!;
    if (i >= k) sum -= nums[i - k]!;
    if (i >= k - 1) best = Math.max(best, sum);
  }
 
  return best;

  // let left = 0, best = -Infinity, sum = 0;

  // for(let right = 0; right < nums.length; right++) {
  //   sum += nums[right]!;
  //   if (right - left + 1 > k) {
  //     sum -= nums[left]!;
  //     left++;
  //   }
  //   if (right - left + 1 === k) best = Math.max(best, sum);
  // }
  // return best;
}