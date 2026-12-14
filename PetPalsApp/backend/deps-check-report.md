## Before (current lock)
      }

      at Object.log (tests/comments.test.js:87:15)

    console.error
      Error in deleteComment: Unauthorized: Only the post owner can delete comments

    [0m [90m 58 |[39m     [36mreturn[39m deletedComment[33m;[39m
     [90m 59 |[39m   } [36mcatch[39m (error) {
    [31m[1m>[22m[39m[90m 60 |[39m     console[33m.[39merror([32m"Error in deleteComment:"[39m[33m,[39m error[33m.[39mmessage)[33m;[39m
     [90m    |[39m             [31m[1m^[22m[39m
     [90m 61 |[39m     [36mthrow[39m error[33m;[39m
     [90m 62 |[39m   }
     [90m 63 |[39m }[33m;[39m[0m

      at error (controllers/commentController.js:60:13)
      at routers/commentRouter.js:63:28


Test Suites: 1 failed, 2 passed, 3 total
Tests:       9 failed, 13 passed, 22 total
Snapshots:   0 total
Time:        22.164 s
Ran all test suites.
exit 0

## After (with change)
      }

      at Object.log (tests/comments.test.js:87:15)

    console.error
      Error in deleteComment: Unauthorized: Only the post owner can delete comments

    [0m [90m 58 |[39m     [36mreturn[39m deletedComment[33m;[39m
     [90m 59 |[39m   } [36mcatch[39m (error) {
    [31m[1m>[22m[39m[90m 60 |[39m     console[33m.[39merror([32m"Error in deleteComment:"[39m[33m,[39m error[33m.[39mmessage)[33m;[39m
     [90m    |[39m             [31m[1m^[22m[39m
     [90m 61 |[39m     [36mthrow[39m error[33m;[39m
     [90m 62 |[39m   }
     [90m 63 |[39m }[33m;[39m[0m

      at error (controllers/commentController.js:60:13)
      at routers/commentRouter.js:63:28


Test Suites: 1 failed, 2 passed, 3 total
Tests:       9 failed, 13 passed, 22 total
Snapshots:   0 total
Time:        21.754 s, estimated 23 s
Ran all test suites.
exit 0

## Coverage run
All files |       0 |        0 |       0 |       0 |                   
----------|---------|----------|---------|---------|-------------------
Test Suites: 3 failed, 3 total
Tests:       0 total
Snapshots:   0 total
Time:        0.875 s, estimated 22 s
Ran all test suites.
exit 0

## glob versions
backend@1.0.0 /home/runner/work/PetPals-beta/PetPals-beta/PetPalsApp/backend
├─┬ eslint@8.57.1
│ └─┬ file-entry-cache@6.0.1
│   └─┬ flat-cache@3.2.0
│     └─┬ rimraf@3.0.2
│       └── glob@14.0.9 deduped
└─┬ jest@29.7.0
  └─┬ @jest/core@29.7.0
    ├─┬ @jest/reporters@29.7.0
    │ └── glob@14.0.9 overridden
    ├─┬ @jest/transform@29.7.0
    │ └─┬ babel-plugin-istanbul@6.1.1
    │   └─┬ test-exclude@6.0.0
    │     └── glob@14.0.9 deduped
    ├─┬ jest-config@29.7.0
    │ └── glob@14.0.9 deduped
    └─┬ jest-runtime@29.7.0
      └── glob@14.0.9 deduped


## npm audit (all packages)
{"info":0,"low":0,"moderate":0,"high":0,"critical":0,"total":0}
