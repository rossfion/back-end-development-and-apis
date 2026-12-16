/**
 * Checks if a given number is prime.
 * @param {number} num - The number to check.
 * @returns {boolean} True if prime, false otherwise.
 */
function isPrime(num) {
  // Primes must be integers greater than 1
  if (typeof num !== 'number' || !Number.isInteger(num) || num <= 1) {
    return false;
  }

  // 2 and 3 are prime
  if (num <= 3) {
    return true;
  }

  // Eliminate multiples of 2 and 3 quickly
  if (num % 2 === 0 || num % 3 === 0) {
    return false;
  }

  // Check divisors up to the square root of num
  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) {
      return false;
    }
  }

  return true;
}
console.log(isPrime(0));
console.log(isPrime(1));
console.log(isPrime(2));
console.log(isPrime(14));
module.exports = { isPrime };
