const accountId = 144553
let accountEmail = "hitesh@google.com"
var accountpassword = "12345"
accountCity = "Jaipur"

// accountId = 2 // not allowed
accountEmail = "hsc@gmail.com"
accountpassword = "6566112"
accountCity = "karnal"
let accountState

console.log(accountId);

console.table([accountId, accountEmail, accountpassword, accountCity,accountState])

/*
Prefer not to use var
because of issue in block scope and functional scope
*/