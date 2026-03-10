console.log('#11. JavaScript homework example file')

/*
 * #1
 *
 * Valid email verification
 */
function isValidEmail(email) {
  // Simple format check: something@something.domain
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

// Examples
// console.log(isValidEmail('example@example.com')) // true
// console.log(isValidEmail('invalid-email'))       // false

/*
 * #2
 *
 * Valid URL verification
 */
function isValidUrl(url) {
  // Validating http, https, domain, optional paths and parameters
  const regex = /^(https?:\/\/)([\w-]+\.)+[\w-]{2,}([\/\w\.-]*)*\/?(\?[\w=&]*)?$/
  return regex.test(url)
}

// Examples
// console.log(isValidUrl('https://www.example.com')) // true
// console.log(isValidUrl('invalid-url'))             // false

// Export functions for tests or other modules
export { isValidEmail, isValidUrl }