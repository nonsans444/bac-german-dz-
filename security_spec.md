# Security Specification - Deutsch Pro BAC

## Data Invariants
1. A user can only read and write their own profile (`/users/{userId}`).
2. A user can only read and write their own scores (`/users/{userId}/scores/{scoreId}`).
3. A user cannot set a `totalScore` arbitrarily; it should ideally be derived or protected (for now, we'll allow owner writes but strictly typed).
4. `createdAt` and `completedAt` must be set to the server timestamp.

## The "Dirty Dozen" Payloads (Deny cases)
1. Creating a profile for another UID.
2. Updating `createdAt` after creation.
3. Writing a score to another user's scores collection.
4. Setting a score > 20 (assuming max BAC score is 20).
5. Setting a score that is not a number.
6. Updating a score record that doesn't belong to the user.
7. Deleting another user's profile.
8. Injecting a massive string into `displayName`.
9. Setting a non-existent `unitId`.
10. Creating a score without the required `unitId` or `score` fields.
11. Bypassing the owner check on listing scores.
12. Modifying `userProfile` fields that should be read-only (like `createdAt`).

## Rules Implementation Plan
- Use `isValidUserProfile` and `isValidUserScore` helpers.
- Enforce `isOwner` for all routes.
- Enforce `request.auth.uid` matches `{userId}`.
