## Before: tests
Test Suites: 1 failed, 2 passed, 3 total
Tests:       9 failed, 13 passed, 22 total
exit 0
## After: tests
Test Suites: 1 failed, 2 passed, 3 total
Tests:       9 failed, 13 passed, 22 total
exit 0

## Before: coverage
All files              |   35.68 |    14.24 |   23.59 |   36.02 |                                                                                                                                        
Test Suites: 1 failed, 2 passed, 3 total
Tests:       9 failed, 13 passed, 22 total
exit 0
## After: coverage
All files              |   35.68 |    14.24 |   23.59 |   36.02 |                                                                                                                                        
Test Suites: 1 failed, 2 passed, 3 total
Tests:       9 failed, 13 passed, 22 total
exit 0
### After: first coverage error
POST /api/users/signup 500 10015.721 ms - 54
FAIL tests/user.test.js (20.688 s)
  ● Console

    console.log
      Attempting to connect to MongoDB (test)

      at log (config/db.js:9:13)

    console.error
      Error during signup: Operation `users.findOne()` buffering timed out after 10000ms

      64 |     return res.status(201).json({ message: "Signup successful" });
      65 |   } catch (error) {
    > 66 |     console.error("Error during signup:", error.message);

## Before: lint

✖ 4 problems (4 errors, 0 warnings)

exit 1
## After: lint

✖ 4 problems (4 errors, 0 warnings)

exit 1

## Why tests fail (before)
  ● Console
  ● Console
  ● User Routes › POST /api/users/signup › should signup a new user with valid credentials
  ● User Routes › POST /api/users/signup › should return an error with invalid credentials
  ● User Routes › POST /api/users/login › should login a user with valid credentials
  ● User Routes › POST /api/users/login › should login a user with valid credentials
  ● User Routes › POST /api/users/login › should return an error with invalid credentials
  ● User Routes › POST /api/users/login › should return an error with invalid credentials
  ● User Routes › GET /api/users › should get all users
  ● User Routes › GET /api/users/:username › should get a user by username
  ● User Routes › GET /api/users/:username › should get a user by username
  ● User Routes › GET /api/users/:username › should return an error if user not found

## glob versions
5

## npm audit (all packages)
{"info":0,"low":0,"moderate":0,"high":0,"critical":0,"total":0}
