# Unique Delta Force Portal (`udf23`) — Fix Verification & Regression Audit Report

**Target Repository Snapshot:** `udf23` (uploaded archive `sai200213/udf23`, commit `67086bf606870a451703f54f70e931394c8f22ea` — post-`udf21` remediation build)  
**Hostnames Covered:** `udfonline.in`, `admin.udfonline.in`, `employee.udfonline.in`  
**Baseline Audited Against:** `udf21_fix_verification_and_regression_audit_report.md` (`UDF-AUD-01` – `UDF-AUD-460`, 281 prior open items)  
**Audit Scope:** Line-by-line verification of all **460 prior findings** (including regression check of all 179 previously `FIXED` items), deep audit of modified & surrounding flows (**18 newly discovered findings/regressions: `UDF-AUD-461` – `UDF-AUD-478`**), and full syntax/rules/config/import integrity checks.

## 1. Overall Fix Verification & Regression Summary

### 1.1 Prior Findings (`UDF-AUD-01` – `UDF-AUD-420`) Verification

| Severity | Total | FIXED | PARTIALLY FIXED | UNFIXED | Full Fix Rate |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **CRITICAL** | 22 | 17 | 4 | 1 | 77.3% |
| **HIGH** | 169 | 65 | 76 | 28 | 38.5% |
| **MEDIUM** | 196 | 105 | 42 | 49 | 53.6% |
| **LOW** | 33 | 17 | 12 | 4 | 51.5% |
| **TOTAL** | **420** | **204** (48.6%) | **134** (31.9%) | **82** (19.5%) | **48.6%** |

### 1.2 Prior `udf21` New Findings (`UDF-AUD-421` – `UDF-AUD-460`) Verification

| Severity | Total | FIXED | PARTIALLY FIXED | UNFIXED | Full Fix Rate |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **CRITICAL** | 6 | 6 | 0 | 0 | 100.0% |
| **HIGH** | 21 | 16 | 5 | 0 | 76.2% |
| **MEDIUM** | 13 | 10 | 3 | 0 | 76.9% |
| **LOW** | 0 | 0 | 0 | 0 | — |
| **TOTAL** | **40** | **32** (80.0%) | **8** (20.0%) | **0** (0.0%) | **80.0%** |

### 1.3 Combined Prior Findings (`UDF-AUD-01` – `UDF-AUD-460`) Verification

| Severity | Total | FIXED | PARTIALLY FIXED | UNFIXED | Full Fix Rate |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **CRITICAL** | 28 | 23 | 4 | 1 | 82.1% |
| **HIGH** | 190 | 81 | 81 | 28 | 42.6% |
| **MEDIUM** | 209 | 115 | 45 | 49 | 55.0% |
| **LOW** | 33 | 17 | 12 | 4 | 51.5% |
| **TOTAL** | **460** | **236** (51.3%) | **142** (30.9%) | **82** (17.8%) | **51.3%** |

- **Net Progress Since `udf21`:** **57 findings fully closed** (25 from `UDF-AUD-01`–`420` + 32 from `UDF-AUD-421`–`460`, including **100% of the 6 CRITICAL `udf21` regressions** and **4 prior CRITICAL findings**: `UDF-AUD-34`, `UDF-AUD-46`, `UDF-AUD-135`, `UDF-AUD-325`). Remaining open prior findings dropped from **281 → 224** (`142 PARTIALLY FIXED` + `82 UNFIXED`).
- **Previously `FIXED` Regression Check (179 items):** **0 regressions detected.** All 179 findings marked `FIXED` in `udf21` remain intact in `udf23`.

### 1.4 Newly Discovered Regressions & Findings (`UDF-AUD-461` – `UDF-AUD-478`)

| Severity | Count | Key Themes |
| :--- | ---: | :--- |
| **CRITICAL** | **2** | Apps Script `Staff` role grants Trash-bypassing `permanent_delete_employee` (`UDF-AUD-461`); `getUploadUrl` `employee`/`profile` contexts bypass `admin` site-scoping & `isDisabled` (`UDF-AUD-462`) |
| **HIGH** | **10** | Missing `attendance (siteId, date)` index breaking `UDF-AUD-448` (`UDF-AUD-463`); `INVITES_SET_EXPIRY` missing from `FIRESTORE_RULES_PERMS` (`UDF-AUD-464`); `recycle_bin` `update`/`delete` unscoped (`UDF-AUD-465`); `REVERT` `targetLevel` jump & double leave deduction (`UDF-AUD-466`); `rejoinEmployeeServer` `'Unassigned'` bypass (`UDF-AUD-467`); Drive sync doc-ID mismatch (`UDF-AUD-468`); `notifications` `readBy` UID spoof (`UDF-AUD-469`); `bgv_records` non-vendor name match (`UDF-AUD-470`); `BusinessSolutionsPage` `SEOHead` `canonicalPath` TS build error (`UDF-AUD-471`); `AdminWebsiteManager` fail-open attendance query (`UDF-AUD-472`) |
| **MEDIUM** | **6** | `unlink_google` omits `googleUid` token revocation (`UDF-AUD-473`); quiz dual-doc points destruction (`UDF-AUD-474`); Sheets append range `A:Z` vs 47 cols (`UDF-AUD-475`); admin `/admin/login` drops `?redirect=` (`UDF-AUD-476`); `AdminCorrectionRequestsPage` fail-open missing `siteId` (`UDF-AUD-477`); `AdminPortalPage` guard mismatches & inactive sub-units (`UDF-AUD-478`) |
| **LOW** | **0** | None |
| **TOTAL NEW** | **18** | **`UDF-AUD-461` through `UDF-AUD-478`** |

## 2. Syntax, Rules & Build Integrity Check

| Check | Target(s) | Result | Details |
| :--- | :--- | :--- | :--- |
| Node.js Syntax Check (`node --check`) | `functions/index.js` (9,277 lines) | **PASS** | Zero JS syntax errors; 59 exported functions, 0 duplicate exports. `UDF-AUD-430` runtime crash (`recordFailedAttempt`) is fixed. |
| Node.js Syntax Check (`node --check`) | 20 other `.js`/`.mjs`/`.cjs` files (`functions/googleFormMapping.js`, `public/sw.js`, `scripts/*`, etc.) | **PASS** | All 21 checked JS/MJS/CJS files pass `node --check` cleanly. |
| Firestore Rules Structural Check | `firestore.rules` (701 lines) | **PASS (Syntax) / WARN (Claims & Logic)** | Balanced braces (`86/86`) and parens (`995/995`). `UDF-AUD-428` CEL delete crash fixed. **Claims mismatch:** `INVITES_SET_EXPIRY` (`L591, 598`) is missing from `FIRESTORE_RULES_PERMS` (`UDF-AUD-464`). |
| Firestore Composite Indexes | `firestore.indexes.json` (302 lines) | **WARN** | Valid JSON; `(isActive ASC, isRelieved ASC)` added for `UDF-AUD-441`. **Missing index:** `attendance (siteId ASC, date DESC)` required by `AdminWebsiteManager.tsx:142` (`UDF-AUD-463`). |
| Storage Rules Structural Check | `storage.rules` (47 lines) | **PASS** | Balanced braces (`8/8`) and parens (`8/8`). Client writes remain denied; uploads flow via `getUploadUrl`. |
| Firebase & Package JSON Configs | `firebase.json`, `firestore.indexes.json`, `package.json`, `tsconfig.json`, `functions/package.json` | **PASS** | All 5 JSON files parse cleanly. All 51 callable/HTTP Cloud Functions have matching `/api/*` hosting rewrites across all 3 targets in `firebase.json`. |
| TypeScript / TSX Import & Prop Integrity | 137 `.ts`/`.tsx` files (`src/`, `components/`, `hooks/`, `utils/`, root) | **WARN (Prop Error)** | **0 broken relative imports** (`src/utils/applyValidationRules.ts:9` is a JSDoc console snippet). **TypeScript prop error:** `components/BusinessSolutionsPage.tsx:116` passes `canonicalPath` instead of required `canonicalUrl` to `<SEOHead>` (`UDF-AUD-471`). *(Note: `node_modules` is not present in the archive, so full `tsc --noEmit` / `vite build` requires `npm install`.)* |
| Vite & Service Worker Config | `vite.config.ts`, `public/sw.js` | **WARN** | `vite.config.ts` `UDF-AUD-449` fixed (`dist` default + `/api/*` denylist). `public/sw.js` (`UDF-AUD-170`) remains unfixed and forces `clients.forEach(c => c.navigate(c.url))`. |

## 3. Fix Verification of Prior `udf21` New Findings (`UDF-AUD-421` – `UDF-AUD-460`)

| ID | Severity | `udf23` Status | Exact File(s) & Lines (`udf23`) | Verification Evidence |
| :--- | :--- | :--- | :--- | :--- |
| `UDF-AUD-421` | **CRITICAL** | **FIXED** | GOOGLE_APPS_SCRIPT_v7.2.js:124-143 | `relieve_employee` and `rejoin_employee` added to `adminActions`. |
| `UDF-AUD-422` | **CRITICAL** | **FIXED** | firestore.rules:549-566 | Removed standalone `BGV_VENDOR` update bypass and locked `vendorId`, `vendorName`, `employeeDocId`, `siteId`. |
| `UDF-AUD-423` | **CRITICAL** | **FIXED** | functions/index.js:5217-5220, 5397-5419 | Removed `isTargetFinal` untrusted `targetLevel` bypass from `processRequestReviewServer` `APPROVE`. |
| `UDF-AUD-424` | **CRITICAL** | **FIXED** | functions/index.js:1498-1513, 1864-1880 | Both `unlinkEmployeeGoogleAccount` and `adminControlEmployeeAuth` now delete `googleUid`. (Token revocation of `googleUid`-only records tracked in `UDF-AUD-473`.) |
| `UDF-AUD-425` | **CRITICAL** | **FIXED** | functions/index.js:1721-1726, 1786-1793 | `selfLinkGoogleAccount` now enforces `ownEmpId === cleanInputId` before cross-collection updates. |
| `UDF-AUD-426` | **CRITICAL** | **FIXED** | components/employee/DataCorrectionPage.tsx:402-408 | `validateSingleField` now explicitly checks `value instanceof File` (`isEmpty = value.size === 0`). |
| `UDF-AUD-427` | **HIGH** | **PARTIALLY FIXED** | firestore.rules:446-452 | Added `isRegisteredUser()`, `hasOnly(['readBy'])`, `hasAll`, and `size <= +1`, but still omits `readBy is list` and `request.auth.uid` membership check (see `UDF-AUD-469`). |
| `UDF-AUD-428` | **HIGH** | **FIXED** | firestore.rules:416-420, 481-493 | Split `leave_balances` `allow write` into `create`/`update`/`delete` and added dual `resource`/`request.resource` site checks on `disciplinary_actions`. |
| `UDF-AUD-429` | **HIGH** | **FIXED** | functions/index.js:4208; firestore.rules:579-580 | Added `EMPLOYEES_CREATE_CORRECTION_LINK` to `FIRESTORE_RULES_PERMS`. |
| `UDF-AUD-430` | **HIGH** | **FIXED** | functions/index.js:1167-1183 | Replaced undefined `recordFailedAttempt` with `checkAndIncrementFailedAttempts` and `clearFailedAttempts` in `changeEmployeePassword`. |
| `UDF-AUD-431` | **HIGH** | **FIXED** | functions/index.js:3728-3737, 4427-4435 | `handleStaffOrUserWritten` now checks for an existing active doc at `doc(authUid)` before clearing claims on old doc deletion. |
| `UDF-AUD-432` | **HIGH** | **FIXED** | functions/index.js:1279-1288, 1345, 1748-1757, 1779 | Both `linkEmployeeGoogleAccount` and `selfLinkGoogleAccount` now check `linkedUid` & `googleUid` uniqueness and normalize email. |
| `UDF-AUD-433` | **HIGH** | **FIXED** | functions/index.js:4066-4073 | `getUploadUrl` `context === 'admin'` fallback restricted to `site_assets/`, `blog_assets/`, `portal_assets/` + management perms. (Remaining `employee`/`profile` bypass tracked in `UDF-AUD-462`.) |
| `UDF-AUD-434` | **HIGH** | **FIXED** | functions/index.js:79, 100 | Both `hashCandidatePasswordServer` and `checkGlobalUniqueness` now check `token.firebase?.sign_in_provider === 'anonymous'`. |
| `UDF-AUD-435` | **HIGH** | **FIXED** | functions/index.js:9125-9145, 9154-9158 | `completeBgvReviewServer` removed `BGV_UPLOAD_CERTIFICATE` and enforces `bgvData.employeeId` ownership. |
| `UDF-AUD-436` | **HIGH** | **PARTIALLY FIXED** | functions/index.js:4753, 4809-4819, 4900-4929 | Added `email_verified === true` check at L4811-4812, but L4815 still checks dead `token.isDisabled` without Firestore/site checks and L4900-4929 remains non-transactional `db.batch()`. |
| `UDF-AUD-437` | **HIGH** | **PARTIALLY FIXED** | functions/index.js:6229-6280 | Added `isDisabled`/`isActive` Firestore check and `origSiteId` check, but nested `origSiteId` inside `resolvedSiteId !== 'Unassigned'` (bypassable — see `UDF-AUD-467`). |
| `UDF-AUD-438` | **HIGH** | **FIXED** | functions/index.js:8430, 8536-8558 | `CHUNK_SIZE` reduced to 200 (<=400 ops/batch) and `overwrite` mode reuses existing doc ID with `{ merge: true }`. |
| `UDF-AUD-439` | **HIGH** | **FIXED** | src/services/storageService.ts:491-505; functions/index.js:3834, 3959-3971 | `getUploadUrl` now allows `staff_accounts/` for `context === 'profile'` with `staff_accounts` ownership check. |
| `UDF-AUD-440` | **HIGH** | **PARTIALLY FIXED** | src/services/driveService.ts:34, 46; src/services/employeeService.ts:1787-1795; functions/index.js:6909-6919 | `driveService.ts` strips display name, but `syncRecordToDriveAndSheetsCore` still queries `employees.doc(recordId)` directly and is called before `employees/{submissionId}` is created (see `UDF-AUD-468`). |
| `UDF-AUD-441` | **HIGH** | **PARTIALLY FIXED** | firestore.indexes.json:3-16; src/services/statsService.ts:34 | Added composite index `employees (isActive ASC, isRelieved ASC)`, but `statsService.ts:34` still queries `where("isRelieved", "==", false)`, excluding legacy active employees missing `isRelieved`. |
| `UDF-AUD-442` | **HIGH** | **FIXED** | src/components/guards/AuthGuard.tsx:29-38; src/routes/AppRoutes.tsx:225-231 | `AuthGuard` now redirects to `/login?redirect=...` instead of `/employee/login`, breaking the infinite loop on `employee.udfonline.in`. |
| `UDF-AUD-443` | **HIGH** | **FIXED** | App.tsx:1141-1155 | Added `subscribedKeyRef` (`${authUser.type}:${authUser.id}`) to reset `hasSubmissionsSubscribedRef` and clear `submittedForms` on user switch. |
| `UDF-AUD-444` | **HIGH** | **FIXED** | components/AdminSiteManagementPage.tsx:746-749 | Hierarchy View now applies the same `allowedSiteIds` site filter as Card View. |
| `UDF-AUD-445` | **HIGH** | **FIXED** | src/services/bgvService.ts:27-35 | `subscribeToBgvRecords` now orders by `createdAt desc`, fails closed on empty `allowedSiteIds`, and caps with `limit(500)`. |
| `UDF-AUD-446` | **HIGH** | **FIXED** | components/AdminPortalPage.tsx:648-715 | Added `canSeeModule(...)` route guards to Submissions, Leaves, Account Updates, Resignations, and Disciplinary views. |
| `UDF-AUD-447` | **HIGH** | **FIXED** | components/AdminDisciplinaryPage.tsx:123-125; components/AdminGrievancesPage.tsx:178-197; components/AdminRecycleBinPage.tsx:129-135; components/AdminMasterEmployeeListPage.tsx:1809, 2238 | All four components now fail closed when `allowedSiteIds` is empty or `siteId` is missing. |
| `UDF-AUD-448` | **MEDIUM** | **PARTIALLY FIXED** | components/AdminWebsiteManager.tsx:138-146; firestore.indexes.json:124-136 | Added `where('siteId', 'in', siteIds)` query, but falls open when `allowedSiteIds` is `[]` (`UDF-AUD-472`) and lacks composite index `(siteId ASC, date DESC)` (`UDF-AUD-463`). |
| `UDF-AUD-449` | **MEDIUM** | **FIXED** | vite.config.ts:57, 131, 143-149 | `generate-version-json` defaults to `dist` and `navigateFallbackDenylist` includes `/^\/api\/.*$/`. |
| `UDF-AUD-450` | **MEDIUM** | **PARTIALLY FIXED** | functions/index.js:6722-6731 | Migrates UID points when `!engSnap.exists`, but still deletes `uidEngSnap.ref` unconditionally when both docs exist (see `UDF-AUD-474`). |
| `UDF-AUD-451` | **MEDIUM** | **FIXED** | functions/index.js:393, 2549, 3469 | `deleteStaffUser`, `moveStorageFolder`, and `getSystemMetrics` now rethrow `HttpsError` cleanly. |
| `UDF-AUD-452` | **MEDIUM** | **FIXED** | functions/index.js:7380-7386 | `syncSubmissionToSheetsServer` now checks `isSheetsSuccess` before stamping `googleFormSyncStatus: 'synced'`. |
| `UDF-AUD-453` | **MEDIUM** | **FIXED** | functions/index.js:6713-6749 | `completeTrainingQuizServer` now runs duplicate check and point increment atomically in `db.runTransaction` with deterministic log ID. |
| `UDF-AUD-454` | **MEDIUM** | **FIXED** | functions/index.js:8321-8328 | `promoteEmployeeServer` now preserves secondary site assignments in `assignedSiteIds`. |
| `UDF-AUD-455` | **MEDIUM** | **PARTIALLY FIXED** | src/services/bgvService.ts:151-167, 313-315 | Retains relieved employees in `existingMap` when passed in, but self-fetch mode (`L151`) still queries `where('isActive', '==', true)`. |
| `UDF-AUD-456` | **MEDIUM** | **FIXED** | src/utils/googleAuthHelper.ts:67-73, 88-94 | Both native and web branches now clean up `GoogleLinkerApp` in `finally` blocks. |
| `UDF-AUD-457` | **MEDIUM** | **FIXED** | src/services/notificationService.ts:109-111 | `markAllRead` now accepts `portalId` and filters unread notifications across `[userId, portalId]`. |
| `UDF-AUD-458` | **MEDIUM** | **FIXED** | src/context/AuthContext.tsx:115, 120, 190-194 | Added `cancelled` flag and cleanup guard to prevent listener leaks across rapid auth changes. |
| `UDF-AUD-459` | **MEDIUM** | **FIXED** | components/AdminPortalPage.tsx:441, 888-889 | Recycle Bin nav and route guard now both check `isSuperAdmin \|\| hasPermission(Permission.EMPLOYEES_TAB_RECYCLE_BIN)`. |
| `UDF-AUD-460` | **MEDIUM** | **FIXED** | components/AdminPortalPage.tsx:410, 772-773 | Invites route guard now includes `Permission.INVITES_CREATE`, matching sidebar visibility. |

## 4. Complete Action List — Remaining Open Prior Findings (224 Total)

All **224 remaining open prior findings** (`82 UNFIXED` + `142 PARTIALLY FIXED`) across `UDF-AUD-01` – `UDF-AUD-460`, grouped by severity (`UNFIXED` listed before `PARTIALLY FIXED` within each severity).

### 4.1 Remaining CRITICAL Findings (5 Total: 1 UNFIXED, 4 PARTIALLY FIXED)

| ID | Status | File(s) & Lines (`udf23`) | Remaining Gap / Evidence |
| :--- | :--- | :--- | :--- |
| `UDF-AUD-136` | **UNFIXED** | `components/AdminWebsiteManager.tsx`, `firestore.rules` (`AdminWebsiteManager.tsx:1184-1201; firestore.rules`) | AdminWebsiteManager.tsx:1184-1201 still displays Emergency Lock (`manualEmergencyLock`), Read-Only Mode (`manualReadOnly`), and circuit-breaker cap controls, while `firestore.rules` contains zero references to `manualEmergencyLock`, `manualReadOnly`, or usage cap fields. |
| `UDF-AUD-03` | **PARTIALLY FIXED** | `functions/index.js` (`functions/index.js:1214-1359, 1424-1504, 1622-1771`) | FIXED parts: (1) selfLinkGoogleAccount (L1631-1642) now requires request.data.googleIdToken and rejects missing tokens; (2) both linkEmployeeGoogleAccount (L1333-1338) and selfLinkGoogleAccount (L1744-1750) now write linkedUid/googleUid without overwriting primary uid; (3) selfLinkGoogleAccount (L1744-1750) no longer wipes passwordHash to ''. UNFIXED parts: (1) linkEmployeeGoogleAccount (L1223-1240) still allows omitting idToken when request.auth.uid exists (falling back to client-supplied email if request.auth.token.email is absent) and never checks decodedToken.email_verified === false (nor does selfLinkGoogleAccount at L1633); (2) linkEmployeeGoogleAccount still never verifies request.auth owns employeeId; (3) unlinkEmployeeGoogleAccount (L1424-1504) was restricted to admin claims (L1430-1439) instead of employee owner, still lacks isDisabled/permission/site checks, and omits deleting googleUid. |
| `UDF-AUD-05` | **PARTIALLY FIXED** | `firestore.rules`, `components/employee/DataCorrectionPage.tsx`, `functions/index.js` (`firestore.rules:146-151, 204-211, 251-254, 556-560; components/employee/DataCorrectionPage.tsx:168-174, 196; functions/index.js:2640-2645, 3861-3866, 3902-3907`) | FIXED in firestore.rules & DataCorrectionPage.tsx: `hasActiveCorrectionToken(resource.data)` was removed from `allow get` on `employees` (L204-211) and `onboarding_submissions` (L251-254) (helper remains unused at L146-151), `correction_requests` `allow get` (L558) now requires `isAdmin() \\|\\|hasPermission(...)`, and `DataCorrectionPage.tsx` calls `getCorrectionChallengeClient(token)` first (L168) and gates target `getDoc` behind `isPostVerify \\|\\|guestVerified \\|\\|!isAnonymous` (L196). UNFIXED in functions/index.js: `deleteStoragePath` (L2640-2645) and `getUploadUrl` (L3861-3866, L3902-3907) still authorize Storage uploads/deletions solely when `activeCorrectionToken` points to a `status === 'pending'` `correction_requests` doc without requiring a verified `sessionToken`. |
| `UDF-AUD-06` | **PARTIALLY FIXED** | `firestore.rules`, `src/services/bgvService.ts`, `components/AdminWebsiteManager.tsx`, `components/AdminInvitesPage.tsx` (`firestore.rules:212-246, 255-273, 321, 340, 351, 370, 381, 400, 405, 412-413, 507, 522-524, 529, 540, 617-620; src/services/bgvService.ts:27-31; components/AdminWebsiteManager.tsx:140; components/AdminInvitesPage.tsx:328-334`) | FIXED in most collections: `canStaffViewSite(...)` was added to `allow list/update/create/delete` on `employees`, `onboarding_submissions`, `leave_requests`, `account_updates`, `resignations`, `attendance`, and `bgv_records` read/staff-update; `bgvService.ts:27-31` now accepts `allowedSiteIds` and `AdminInvitesPage.tsx:328-334` scopes queries by `sites`. REMAINING GAPS: (1) `firestore.rules:413` (`disciplinary_actions` `allow delete`) completely omits `canStaffViewSite`, and `L412` (`allow update`) checks `request.resource.data.get('siteId', '')` instead of `resource.data.get('siteId', '')`; (2) `firestore.rules:522-524` (`bgv_records` `allow create`) omits `canStaffViewSite` and `L540` leaves `\\|\\|hasPermission('BGV_VENDOR')` unscoped; (3) `AdminWebsiteManager.tsx:140` still queries `collection(db, 'attendance')` without site scoping; (4) all rules include `siteId == '' \\|\\|...`, permitting cross-site access to records with empty/missing `siteId`. |
| `UDF-AUD-25` | **PARTIALLY FIXED** | `functions/index.js`, `src/utils/bulkImportUtils.ts`, `src/services/employeeService.ts` (`functions/index.js:8333, 8399-8474; src/utils/bulkImportUtils.ts:798-803; src/services/employeeService.ts:1321-1326, 1435-1441`) | FIXED parts: (1) bulkImportEmployeesServer now writes employees/{submissionId} (L8455) matching onboarding_submissions/{submissionId} (L8456); (2) employeeRecord now populates assignedSiteIds, activeAssignments, needsProfileCompletion: null, and data (L8411-8439), and getPaginatedEmployees (employeeService.ts:1321-1323, 1437) moved ACTIVE needsProfileCompletion filtering in-memory; (3) bulkImportUtils.ts:800 now passes importMode and defaultStatus in options. UNFIXED parts: (1) bulkImportEmployeesServer (L8333, L8413) ignores options.importMode and hardcodes needsProfileCompletion: null (breaking PENDING/INCOMPLETE imports); (2) default password at L8399-8401 still uses `${row.fullName.split(' ')[0]}@${rawPhone \\|\\|rawDob.slice(0, 4)}` instead of lowercase firstnameYYYY@last4; (3) L8431/L8438 still only spreads row.formData (undefined for flat CSV rows). |

### 4.2 Remaining HIGH Findings (109 Total: 28 UNFIXED, 81 PARTIALLY FIXED)

| ID | Status | File(s) & Lines (`udf23`) | Remaining Gap / Evidence |
| :--- | :--- | :--- | :--- |
| `UDF-AUD-08` | **UNFIXED** | `src/contexts/DataContext.tsx`, `src/services/authService.ts`, `firestore.rules` (`DataContext.tsx:526, authService.ts:83, firestore.rules:212-220`) | DataContext.tsx:526 still queries `employees` with `where('employeeId', '==', employeeId)`, and authService.ts:83 still queries `employees` with `where('linkedGoogleEmail', '==', ...)`. Under firestore.rules:216-220, employee `allow list` only permits `uid`, `linkedUid`, or `recruitedBy == request.auth.uid`, so both queries still fail with `permission-denied` before falling back. |
| `UDF-AUD-103` | **UNFIXED** | `src/services/employeeService.ts` (`src/services/employeeService.ts:2353-2369`) | updateSubmissionEmployeeId still updates only onboarding_submissions (L2362) and employees (L2367) without updating Auth custom claims, Storage paths, or linked collections. |
| `UDF-AUD-144` | **UNFIXED** | `components/EmployeeLoginPage.tsx` (`EmployeeLoginPage.tsx:44-50, 67, 152, 364-373`) | EmployeeLoginPage.tsx:44-50 still triggers `handleGoogleLogin()` inside `useEffect` on `?sso=google` (blocked by browser popup blockers without user gesture), L67 still passes raw `employeeId` without `.trim().toUpperCase()`, and L364-373 Step 2 'Verify' still performs zero backend verification. |
| `UDF-AUD-148` | **UNFIXED** | `src/utils/googleAuthHelper.ts` (`src/utils/googleAuthHelper.ts:205-232`) | On native Capacitor platforms, googleLinkForOnboarding (L206-209) still calls googleSignInForOnboarding() (signInWithCredential instead of linkWithCredential), and on web (L212) still downgrades the global auth singleton to browserSessionPersistence. |
| `UDF-AUD-157` | **UNFIXED** | `scripts/generateStaticPages.js`, `firestore.rules` (`scripts/generateStaticPages.js:64-76, 102-125; firestore.rules:647-650`) | `scripts/generateStaticPages.js:105` still issues an unauthenticated `fetchFirestore('blog_posts?pageSize=100')` GET request without a `:runQuery` structured query filtering `isPrivate == false`, which `firestore.rules:648` (`allow read: if resource.data.get('isPrivate', false) != true \\|\\|isRegisteredUser();`) rejects with HTTP 403 `PERMISSION_DENIED`, causing `fetchBlogPosts()` to return `[]`. |
| `UDF-AUD-158` | **UNFIXED** | `firebase.json`, `vercel.json`, `netlify.toml` (`firebase.json:43, 439, 771; vercel.json:1-13; netlify.toml:1-12`) | `firebase.json` CSP headers at `L43` (`main-site`), `L439` (`admin-portal`), and `L771` (`employee-portal`) still completely omit `pagead2.googlesyndication.com`, `googleads.g.doubleclick.net`, `tpc.googlesyndication.com`, and `*.adtrafficquality.google`. Both `vercel.json:2-3` and `netlify.toml:2-3` still run `npm run build` publishing `dist` instead of `dist-public` and omit all `/api/*` rewrites and security headers. |
| `UDF-AUD-163` | **UNFIXED** | `src/services/bgvService.ts` (`src/services/bgvService.ts:186-222, 256-261, 412-422, 472-488, 524-533`) | syncBgvCandidates still reads emp.profileData \\|\\|emp.formData (ignoring emp.data and Form Builder UUIDs), still falls back to \\|\\|bgvSites[0] (L261), and client fallbacks in staffApproveBgv/staffDirectCompleteBgv/staffRejectBgv still never sync employees/{id}.bgvStatus. |
| `UDF-AUD-165` | **UNFIXED** | `src/services/requestService.ts` (`src/services/requestService.ts:20-57, 340-348`) | uploadFilesInObject still catches upload errors and sets result[key] = null (L48-51), only checks top-level keys for instanceof File (L43), and revertWorkflowRequest fallback (L340-348) still omits approvalHistory and leave-balance refunds. |
| `UDF-AUD-172` | **UNFIXED** | `functions/index.js` (`functions/index.js:2640-2645, 3851-3869, 3902-3907`) | Completely unfixed: deleteStoragePath (L2640-2645) and getUploadUrl (L3851-3869 for onboarding, L3902-3907 for employee) still grant isAuthorized = true to any authenticated (including anonymous) caller whenever the target document has an activeCorrectionToken whose correction_requests doc has status === 'pending' (or folderName matches a pending correction_requests doc), without verifying that the caller supplied the matching correctionToken or a verified sessionToken. |
| `UDF-AUD-173` | **UNFIXED** | `functions/index.js` (`functions/index.js:4945-4992, 5722-5730`) | Completely unfixed: onSubmissionCreated (L4946-4985) still queries only the employees collection (never scanning onboarding_submissions for DUPLICATE_SUBMISSION) and still writes only updates.duplicateMatches = duplicateMatches (L4990) without setting updates.duplicateCheck. Meanwhile, approveOnboardingServer (L5723) still only checks subData.duplicateCheck && subData.duplicateCheck.isDuplicate. |
| `UDF-AUD-174` | **UNFIXED** | `src/contexts/DataContext.tsx` (`src/contexts/DataContext.tsx:316-325, 353-375`) | `allowedSiteIds` (L316-325) still returns `undefined` whenever a staff role has `EMPLOYEES_VIEW_SCOPE_ALL` or `SUBMISSIONS_VIEW_SCOPE_ALL` (and does not check `permissionOverrides` or `isDisabled`), causing `scopedLeaveRequests`, `scopedAccountUpdateRequests`, `scopedResignationRequests`, and `scopedDisciplinaryActions` (L353-375) to hit `if (!allowedSiteIds \\|\\|allowedSiteIds.length === 0) return [];` and return 0 records. |
| `UDF-AUD-191` | **UNFIXED** | `functions/index.js` (`functions/index.js:4794-4809, 4856-4858`) | All three sub-issues remain unfixed: (1) L4794 still sets `const allowedFields = Array.isArray(reqData.requestedFields) && reqData.requestedFields.length > 0 ? new Set(reqData.requestedFields) : null;` allowing arbitrary field overwrites when requestedFields is empty; (2) L4856 still only tests `/name\\|applicant_?name/i.test(keyLower)` and does not check the Full Name Form Builder UUID `7debf274-baee-4bac-a137-4b4b46719874`; (3) L4802-4809 still does not sync corrected fields to onboarding_submissions when targetType === 'employee'. |
| `UDF-AUD-192` | **UNFIXED** | `functions/index.js` (`functions/index.js:3113-3195, 3245-3250`) | Completely unfixed: claimEmployeeProfile still does not require request.auth (L3117: `const currentUid = request.auth ? request.auth.uid : null;`, L3248: `claimedByUid: currentUid \\|\\|''`) and still calls checkClaimDailyAttempts(db, trimmedId.toUpperCase()) at L3128 before checking legacy_claim_config.enabled (L3148-3151) or whether the legacy employee record exists (L3178-3192). |
| `UDF-AUD-193` | **UNFIXED** | `functions/index.js` (`functions/index.js:1362-1421`) | Completely unfixed: verifyEmployeePassword (L1362-1421) still has zero request.auth check and zero caller ownership verification, and still uses a separate rate-limit bucket `verify_${employeeId}` (L1378). |
| `UDF-AUD-195` | **UNFIXED** | `functions/index.js` (`functions/index.js:1214-1359`) | Completely unfixed: linkEmployeeGoogleAccount never verifies that request.auth owns employeeId (when idToken is supplied, L1226-1234 only proves control of the new Google account being linked), and never checks whether the target employee already has a linkedGoogleEmail/linkedUid bound to a different Google account. Anyone knowing a predictable default password can hijack an employee's account by binding their own Google idToken. |
| `UDF-AUD-205` | **UNFIXED** | `src/services/employeeService.ts` (`src/services/employeeService.ts:4443-4450, 4477-4480`) | getDashboardAnalytics still executes an unscoped collection-wide query on employees when allowedSiteIds is provided (L4443-4449) and still truncates allowedSiteIds.slice(0, 10) for leave counts (L4478-4479). |
| `UDF-AUD-206` | **UNFIXED** | `src/services/employeeService.ts` (`src/services/employeeService.ts:1167-1174`) | When hasSiteFilter is true, getPaginatedSubmissions (L1167-1174) still runs an unscoped query across onboarding_submissions without any site constraint, failing firestore.rules for site-scoped staff. |
| `UDF-AUD-212` | **UNFIXED** | `src/services/employeeService.ts` (`src/services/employeeService.ts:2247, 2282-2284, 2301-2303`) | subscribeToEmployeeByUid still runs where('linkedGoogleEmail', '==', auth.currentUser?.email \\|\\|'') (L2247) and still issues client-side updateDoc(docRefTarget, { uid }) (L2283, L2302). |
| `UDF-AUD-213` | **UNFIXED** | `src/services/employeeService.ts` (`src/services/employeeService.ts:2395-2408`) | revertSubmissionWorkflow still moves files from employees/${empId} (L2396) instead of employees/${submissionId}/joining and never rewrites formData storage paths back to onboarding/. |
| `UDF-AUD-215` | **UNFIXED** | `src/services/employeeService.ts` (`src/services/employeeService.ts:4946-4963`) | adminUpdateEmployeeEmail still updates only email, profileData.personalDetails.email, and data.email on employees/{id} without updating the Form Builder email UUID key or syncing onboarding_submissions. |
| `UDF-AUD-224` | **UNFIXED** | `functions/index.js` (`functions/index.js:2008-2037, 2132-2145`) | UNFIXED: In `getSecureDocumentURL`, L2009 still equates `staffDoc.type === 'Admin'` with `isSuperAdminCaller`, L2029-2030 still fails open (`else if (!docSite) { isAuthorized = true; }`) whenever `targetDocId` does not resolve to a site-bound doc (such as when `targetDocId` is an `employeeId` like `HY140001`), and L2141 still matches `d.ownerEmail === request.auth.token.email` without verifying `request.auth.token.email_verified === true`. |
| `UDF-AUD-225` | **UNFIXED** | `functions/index.js` (`functions/index.js:2238-2240, 2267-2269, 2295`) | UNFIXED: In `getBatchSignedViewUrls`, L2238-2240 still immediately sets `isAdminOrStaff = true` from `request.auth.token.isAdmin \\|\\|token.isSuperAdmin` without reading Firestore `staff_accounts` for live `isDisabled`/`isActive` status; L2268 still treats `staffDoc.type === 'Admin'` as `isSuperAdminCaller`; and L2295 still fails open (`const allowed = (!docSite \\|\\|staffSites.includes(docSite));`). |
| `UDF-AUD-226` | **UNFIXED** | `functions/index.js` (`functions/index.js:2531-2533, 2568-2587`) | UNFIXED: Although L2531-2533 added a `request.auth.token.isDisabled === true` check, `computeAndApplyUserClaims` (L4124-4126) clears claims to `{}` rather than stamping `isDisabled: true` on tokens. L2568-2569 still sets `isAuthorized = true` directly from `token.isAdmin \\|\\|token.isSuperAdmin` without checking Firestore `staff_accounts`, and L2579-2585 still authorizes any active branch staff to delete individual files of employees at other sites without verifying `sitesManaged`. |
| `UDF-AUD-229` | **UNFIXED** | `functions/index.js` (`functions/index.js:4326-4410`) | UNFIXED: Neither `onRoleWritten` (L4350-4354) nor `handleStaffOrUserWritten` (L4396-4405) calls `admin.auth().revokeRefreshTokens(authUid)` when a staff account is disabled, deleted, or downgraded to a lower-privilege role. |
| `UDF-AUD-231` | **UNFIXED** | `functions/index.js` (`functions/index.js:7235, 7279`) | UNFIXED: Both `syncEmployeeToGoogleDriveServer` (L7235) and `syncSubmissionToSheetsServer` (L7279) still include `\\|\\|prof.type === 'Admin'` when setting `isSuperAdmin = true`, allowing any staff member whose profile has `type === 'Admin'` to trigger SuperAdmin-only Drive/Sheets syncs. |
| `UDF-AUD-232` | **UNFIXED** | `functions/index.js` (`functions/index.js:7320-7327, 7390-7398`) | UNFIXED: `getDraftSubmissionSecure` still trusts spoofable `cf-connecting-ip` and `x-forwarded-for` headers before `rawRequest.ip` (L7321-7325), still lacks a `request.auth` check (L7320), and still overwrites `activeSessionUid: request.auth.uid` on any non-Google draft whose ID is supplied (L7391-7397). |
| `UDF-AUD-270` | **UNFIXED** | `src/services/requestService.ts` (`src/services/requestService.ts:340-348`) | revertWorkflowRequest still falls back to direct client setDoc(docRef, { status: 'Pending', currentLevel: targetLevel }, { merge: true }) omitting approvalHistory. |
| `UDF-AUD-282` | **UNFIXED** | `firebase.json` (`firebase.json:43, 439, 771`) | `Content-Security-Policy` in `firebase.json` still includes `'unsafe-inline'` in `script-src` across all three targets (`main-site` at `L43`, `admin-portal` at `L439`, and `employee-portal` at `L771`). |
| `UDF-AUD-07` | **PARTIALLY FIXED** | `functions/index.js` (`functions/index.js:2020-2037, 2285-2298, 2419-2484, 2566-2587, 3962-4044`) | FIXED parts: moveStorageFolder (L2477-2478) replaced non-admin .includes(uid) substring matching with exact segment matching against allowedIds; getUploadUrl context === 'admin' now restricts public/* (L3969-3972) and site-scopes employees/* (L4012-4028). UNFIXED parts: (1) getSecureDocumentURL (L2020-2030) and getBatchSignedViewUrls (L2289-2295) still query employees.doc(targetDocId) directly instead of resolveEmployeeDocAdmin and still fail open on !docSite (L2029-2030: 'else if (!docSite) { isAuthorized = true; }', L2295: '(!docSite \\|\\|staffSites.includes(docSite))'); (2) moveStorageFolder (L2427-2438) still has no site-isolation check for staff; (3) deleteStoragePath (L2568-2570) still short-circuits isAuthorized = true for any token.isAdmin before the !isSuperAdmin employee-directory check (L2581); (4) getUploadUrl admin else-branch (L4032-4042) still allows any active staff to upload to non-public/non-employees paths. |
| `UDF-AUD-10` | **PARTIALLY FIXED** | `functions/index.js` (`functions/index.js:5117, 5677, 5734-5748, 6019, 6055-6070, 6184-6234, 6506-6513, 7466-7475, 7972-7984, 8185-8200, 8443-8453, 9078-9088`) | FIXED parts: Role ID typo fixed across processRequestReviewServer (L5117), approveOnboardingServer (L5677), relieveEmployeeServer (L6019), and rejoinEmployeeServer (L6184) to check both 'role-super-admin' and 'super-admin'; Firestore fallback added to rejoinEmployeeServer (L6192-6212); site isolation added to deleteSiteServer (L7972-7984). UNFIXED parts: (1) Site-isolation checks in approveOnboardingServer (L5735-5740), relieveEmployeeServer (L6056-6061), rejoinEmployeeServer (L6227-6232), permanentDeleteEmployeeServer (L7467-7472), promoteEmployeeServer (L8186-8190), bulkImportEmployeesServer (L8444-8448), and completeBgvReviewServer (L9079-9085) STILL read token.permissions and token.sitesManaged instead of Firestore-loaded staffDoc.sitesManaged / role permissions when falling back to Firestore; (2) logClientAuditEvent (L6506-6513) still lacks a Firestore fallback and still does not check token.isDisabled === true. |
| `UDF-AUD-11` | **PARTIALLY FIXED** | `src/contexts/NotificationContext.tsx`, `functions/index.js`, `App.tsx` (`NotificationContext.tsx:26, 33, 161, 184-191; functions/index.js:8955-8958; App.tsx:2526`) | Fixed: guest/candidate excluded (NotificationContext.tsx:26, 33), `sendNotification` deps updated to `[user]` (L161), `markAllNotificationsAsRead` includes `employeeId`/`portalId` (L185-186), and `sendNotificationServer` blocks non-admins from `ROLE:*` (functions/index.js:8955). Remaining: `markAllNotificationsAsRead` (L184-191) still omits `ROLE:${user.roleId}` and `'ROLE:employee'`, `App.tsx:2526` still omits `'ROLE:employee'`/`'ROLE:role-security-guard'` from `employeeProps.notifications`, and `sendNotificationServer` (L8958) still allows non-admins to message `'all_admins'`/`'admin'`. |
| `UDF-AUD-12` | **PARTIALLY FIXED** | `components/AdminInvitesPage.tsx`, `functions/index.js`, `firestore.rules` (`AdminInvitesPage.tsx:594-610; functions/index.js:3609-3624; firestore.rules:566-583`) | recordReferralMetricServer (functions/index.js:3621-3623) now requires request.auth for metric==="joined", and firestore.rules:569-581 allows INVITES_SET_EXPIRY/INVITES_EDIT/INVITES_REACTIVATE on active invites. However, AdminInvitesPage.tsx:500 still writes createdBy using authUser.id before auth.currentUser?.uid, and reactivation (L605-609) still toggles isReusable directly from client. |
| `UDF-AUD-13` | **PARTIALLY FIXED** | GOOGLE_APPS_SCRIPT_v7.2.js:20-32, 76-104, 147-152, 202; firestore.rules:207, 254 | `verifyViaApi` now queries `staff_accounts/{uid}` and enforces `isDisabled`/`isActive`, and `submit_to_form` requires `isSuperAdmin \|\| isStaff`; however, `checkFirestoreAccess` still relies on HTTP 200 GET and `handleUpload` still uses attacker-controlled `data.employeeName`. |
| `UDF-AUD-21` | **PARTIALLY FIXED** | `src/components/guards/AuthGuard.tsx`, `src/context/AuthContext.tsx`, `src/routes/AppRoutes.tsx` (`AuthGuard.tsx:27-50, AppRoutes.tsx:187-198, 247-257`) | Fixed: AuthGuard.tsx:27-35 now treats `UserType.PUBLIC` and `roleId === 'guest'` as unauthenticated and redirects to `/login` for `/dashboard`. Remaining: (1) cross-portal users (`UserType.EMPLOYEE` on `admin` or `UserType.ADMIN` on `employee`) still redirect to `/employee/dashboard` or `/admin/dashboard` (L41-44) which hits `/*` in an infinite loop; (2) redirecting `/employee/*` guests to `/employee/login` (L32) introduced a new infinite loop on `appTarget === 'employee'` because AppRoutes.tsx:217-258 has no `/employee/login` route. |
| `UDF-AUD-22` | **PARTIALLY FIXED** | `components/AdminInvitesPage.tsx` (`AdminInvitesPage.tsx:334-350`) | SuperAdmin/INVITES_VIEW_ALL queries (L341-342) now filter with where("recruitedBy", "!=", null) and limit(250) instead of limit(50) without a where clause. However, non-SuperAdmin recruiters (L346-349) still include (authUser as any)?.username in targetRecruiterIds passed to where("recruitedBy", "in", ...), which fails Firestore rules requiring recruitedBy == request.auth.uid. |
| `UDF-AUD-30` | **PARTIALLY FIXED** | `firestore.rules` (`firestore.rules:57-79, 157-166, 192-193, 198-199, 457, 470, 478, 558-559`) | FIXED: `canAdminManageEmployees()` (`L57-79`) now includes `SUBMISSIONS_REJECT`, `SUBMISSIONS_ADD_COMMENTS`, `SUBMISSIONS_EDIT_COMMENTS`, `SUBMISSIONS_REVERT_DECISION`, `SUBMISSIONS_CREATE_CORRECTION_LINK`, `SUBMISSIONS_VIEW_CORRECTION_LINKS`, `EMPLOYEES_EDIT_PROFILE`, `EMPLOYEES_CORRECT_ID`, `EMPLOYEES_ACTION_RESTORE`, `EMPLOYEES_ACTION_RELIEVE`, and `EMPLOYEES_ACTION_REJOIN`; `roles` (`L457`) allows `MANAGE_ROLES`; `staff_accounts`/`staff` (`L192-193, 198-199`) allow `MANAGE_STAFF`; `leave_balances` (`L470`) allows `LEAVES_MANAGE_BALANCES`; `correction_requests` (`L558-559`) allows `SUBMISSIONS_CREATE_CORRECTION_LINK` and `EMPLOYEES_REQUEST_CORRECTION`. STILL OMITTED: `settings/leave_policy` (`L162`) omits `LEAVES_MANAGE_BALANCES`, `leave_policy/{id}` (`L478`) still requires `isSuperAdmin()` only, `settings/{docId}` (`L157-166`) omits `docId == 'roles' && hasPermission('MANAGE_ROLES')`, `correction_requests` (`L558`) omits `SUBMISSIONS_VIEW_CORRECTION_LINKS`, and `canAdminManageEmployees()` omits `SUBMISSIONS_ASSIGN_EMPLOYEE_ID`. |
| `UDF-AUD-36` | **PARTIALLY FIXED** | `functions/index.js`, `src/services/employeeService.ts` (`functions/index.js:6273-6378`) | FIXED parts: Path A of rejoinEmployeeServer now re-enables Firebase Auth (L6364-6378) and updates the existing onboarding_submissions doc's employeeId/status (L6347-6359). UNFIXED parts: (1) L6274 spreads ...origData (copying linkedUid, googleUid, linkedGoogleEmail to the new employee doc) while L6317-6320 never clears linkedUid/googleUid/linkedGoogleEmail from origEmpSnap.ref, so employeeGoogleLogin (L584-604) can still match the old relieved record first and throw permission-denied; (2) Path A does not create onboarding_submissions/{cleanNewId} (only updates the old submission doc ID); (3) carried-over Storage paths under employees/${oldSubmissionId}/joining/... are never copied or rewritten to the new employee ID. |
| `UDF-AUD-37` | **PARTIALLY FIXED** | `src/services/employeeService.ts`, `App.tsx` (`src/services/employeeService.ts:2393-2411, App.tsx:2166-2172`) | App.tsx:2166-2172 now migrates both onboarding/${subId} and onboarding/${linkedUid} in handleApproveProfileCompletion; however, revertSubmissionWorkflow in employeeService.ts:2395-2401 still moves files from employees/${empId} instead of employees/${submissionId}/joining and never rewrites formData storage paths. |
| `UDF-AUD-39` | **PARTIALLY FIXED** | `functions/index.js` (`functions/index.js:6022-6040, 6078-6105, 7429-7446, 8150-8170, 8230-8234`) | FIXED parts: (1) relieveEmployeeServer now accepts EMPLOYEES_ACTION_RELIEVE (L6023, L6036) and clears currentSiteId: null, assignedSiteIds: [], activeAssignments: [] on both employees and onboarding_submissions (L6078-6105); (2) promoteEmployeeServer now accepts EMPLOYEES_ACTION_PROMOTE and EMPLOYEES_EDIT_PROFILE (L8151-8152, L8166-8167) and updates assignedSiteIds on site transfer (L8232). UNFIXED part: permanentDeleteEmployeeServer (L7430, L7440) still checks only DELETE_EMPLOYEE and SUBMISSIONS_APPROVE, omitting DELETE_SUBMISSION. |
| `UDF-AUD-48` | **PARTIALLY FIXED** | `src/services/blogService.ts`, `firestore.rules` (`src/services/blogService.ts:23, 31, 40, 81, firestore.rules:13-15, 647-650`) | Private blog leak to anonymous sessions is fixed: firestore.rules:648 uses isRegisteredUser() (excluding sign_in_provider == 'anonymous') and blogService.ts:23 checks !auth.currentUser.isAnonymous, while createBlogPost (L81) writes isPrivate: post.isPrivate === true. However, blogService.ts:31,40 still queries where('isPrivate', '==', false), which still hides legacy public posts missing the isPrivate field. |
| `UDF-AUD-55` | **PARTIALLY FIXED** | `functions/index.js`, `src/utils/workflowHelper.ts`, `components/AdminRoleManagementPage.tsx` (`functions/index.js:5156-5173, 5253-5264, 5310-5358, 5362-5377, 5503-5512; src/utils/workflowHelper.ts:58-97; components/AdminRoleManagementPage.tsx:720-737`) | FIXED parts: (1) processRequestReviewServer (L5156-5173) now loads and applies staff_accounts/{uid}.permissionOverrides; (2) immediate resignation approval (L5504-5512) now disables Firebase Auth; (3) REVERT (L5310-5358) now reverts employee/submission state and re-enables Auth for resignations and restores previousValue for account_updates; (4) saveUserOverrides (AdminRoleManagementPage.tsx:724-727) now persists allowedPrefillFieldIds. UNFIXED part: Unassigned site workflow level escalation remains desynchronized — workflowHelper.ts:86 escalates based on isRoleAssignedToSite(levelConfig.roleId, site, staffUsers, roles), whereas processRequestReviewServer (L5254-5263, L5363-5377) only checks whether l.roleId is non-empty in settings/workflows without checking if any staff user with that role is assigned to the site. |
| `UDF-AUD-56` | **PARTIALLY FIXED** | `functions/index.js` (`functions/index.js:2858-2906, 2940-2948, 2990-3074`) | FIXED parts: (1) processNoticePeriodExitsCron now uses IST date via Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }) (L2997), clears assignedSiteIds: [] and activeAssignments: [] (L3024-3025, L3040-3041), and marks resignations isProcessed: true (L3050-3060); (2) autoDeleteRecycleBin now calls deleteAssociated for uniqueId, data.employeeId, and data.submissionId (L2885-2894) and deletes the Firebase Auth user (L2897-2905). UNFIXED parts: autoDeleteRecycleBin still only deletes Storage prefix employees/${docSnap.id}/ (L2860) without also deleting employees/${data.employeeId}/ when docSnap.id !== data.employeeId, and expired /recycle_bin cleanup (L2941-2948) still deletes only the recycle_bin wrapper doc without deleting underlying STAFF records or Auth accounts. |
| `UDF-AUD-61` | **PARTIALLY FIXED** | `App.tsx`, `components/AdminPortalPage.tsx`, `src/contexts/DataContext.tsx` (`App.tsx:1141-1186, AdminPortalPage.tsx:223-249, DataContext.tsx:555-560`) | Fixed for Admins: `App.tsx:1154-1169` removed `ADMIN_DASHBOARD` from `shouldSubscribe` and uses `hasSubmissionsSubscribedRef` to prevent tear-down on tab switches; `AdminPortalPage.tsx:225-227` stopped subscribing to leaves/updates/resignations on `ADMIN_DASHBOARD`. Remaining: for Employees, both `DataContext.tsx:555` and `App.tsx:1174` still attach duplicate `subscribeToSubmissionsByUid(user.id, ...)` listeners. |
| `UDF-AUD-62` | **PARTIALLY FIXED** | `src/services/employeeService.ts` (`src/services/employeeService.ts:1167-1241`) | getPaginatedSubmissions now checks sub.siteId/sub.siteName/sub.currentSiteId (L1203, 1208-1209) and searches employeeId, id, phoneNumber, aadhaar, recruiter, and inviteCode (L1228-1239); however, when hasSiteFilter \\|\\|hasSearchFilter is true (L1167-1200), it still downloads the entire status collection from onboarding_submissions plus settings/sites on every page/filter load. |
| `UDF-AUD-63` | **PARTIALLY FIXED** | `App.tsx` (`App.tsx:1777-1788`) | App.tsx:1778 now captures `activeEmail` BEFORE calling `signInWithPopup(auth, provider)` (fixing the `activeEmail === signedInEmail` tautology). However, L1783 still calls `signInWithPopup(auth, provider)` instead of `reauthenticateWithPopup(auth.currentUser, provider)`, so selecting a different Google account in the popup still overwrites `auth.currentUser` and corrupts the active admin Firebase Auth session before throwing the mismatch error. |
| `UDF-AUD-72` | **PARTIALLY FIXED** | `components/employeeFormFields/EmployeeFileUploadField.tsx` (`EmployeeFileUploadField.tsx:163-175, 260-265`) | Fixed: pre-compression ceiling raised to 15MB (L164-168) so PDFs > 5MB can be compressed before checking `maxMB`, and `handleOpenExistingCropper` (L260-265) removed `!(typeof value === 'string')` so re-cropping works after upload. Remaining: replacing/removing files still does not delete orphaned objects in Cloud Storage. |
| `UDF-AUD-75` | **PARTIALLY FIXED** | `src/utils/bulkImportUtils.ts`, `functions/index.js` (`src/utils/bulkImportUtils.ts:592-597, 798-801, 875, functions/index.js:8333`) | checkForDatabaseDuplicates (L594-595) now queries top-level phoneNumber instead of non-existent personalDetails.phoneNumber, and bulkImportEmployees (L800) now passes importMode and defaultStatus to bulkImportEmployeesServer. However, functions/index.js:8333 ignores importMode/defaultStatus on the server, existingConflicts is still not passed, and the client fallback (L875) still calls hashCandidatePassword sequentially per row. |
| `UDF-AUD-82` | **PARTIALLY FIXED** | `functions/index.js` (`functions/index.js:1790-1798, 1833-1849, 1891-1923`) | FIXED parts: (1) unlink_google (L1834-1847) now clears custom claims and revokes refresh tokens for prevUids; (2) reset_to_default (L1893-1922) now merges profileData and checks Form Builder UUIDs for DOB, phone, and Aadhaar. UNFIXED part: Lines 1790-1797 still enforce `if (!isSuperAdmin) throw new functions.https.HttpsError('permission-denied', 'Only Super Administrators can perform employee credential resets or auth provider changes.')`, continuing to reject 100% of delegated HR staff holding EMPLOYEES_MANAGE_SECURITY. |
| `UDF-AUD-84` | **PARTIALLY FIXED** | `functions/index.js` (`functions/index.js:7949-7984, 8008-8025`) | FIXED parts: (1) deleteSiteServer (L7972-7984) now enforces managedSites.includes(siteId) for non-SuperAdmins without MANAGE_ALL_SITES, preventing cross-branch site deletion; (2) Dependency Check #2 (L8013-8025) now filters out calendar-expired (expiresAt < Date.now()) and single-use-consumed (isReusable === false && joined >= 1) referral invites so sites are no longer deadlocked. UNFIXED minor part: L7950-7953 and L7965 still authorize SITES_MANAGE and MANAGE_SITES in addition to SITES_DELETE, allowing branch managers without explicit SITES_DELETE permission to delete their assigned sites. |
| `UDF-AUD-85` | **PARTIALLY FIXED** | `functions/index.js` (`functions/index.js:4906, 5032-5038, 6846-6857, 6965-7007, 7159-7166, 7303-7308`) | FIXED parts: (1) syncRecordToDriveAndSheetsCore (L6857-7007) now wraps execution in try/catch and resets driveBackupStatus: 'failed' on thrown errors; (2) syncRecordToDriveAndSheetsCore (L6979-6984) only sets googleFormSyncStatus: 'synced' when isSheetsSuccess is true; (3) employee Drive URLs are now written to data, profileData, and formData (L6965-6969); (4) Sheets append (L7162) now uses valueInputOption: 'RAW'. UNFIXED parts: (1) onSubmissionCreated (L4906) still runs with default 60s/256MiB limits with no stale-in_progress TTL check at L6846, so a timeout/OOM kill still permanently deadlocks driveBackupStatus: 'in_progress'; (2) syncSubmissionToSheetsServer (L7303-7308) still unconditionally stamps googleFormSyncStatus: 'synced' even when appendSubmissionToSheetsServer returns 'form_sync_failed', 'form_sync_not_configured', or 'form_sync_error'. |
| `UDF-AUD-87` | **PARTIALLY FIXED** | `functions/index.js` (`functions/index.js:4595-4601, 4720-4731, 4765-4768, 4802-4821`) | FIXED parts: (1) verifyCorrectionIdentity (L4596-4601) and submitCorrectionServer (L4721-4726) now enforce expiresAt; (2) submitCorrectionServer (L4729-4731) now verifies sessionToken === reqData.activeSessionToken; (3) submitCorrectionServer now updates formData for employee targets (L4806-4808) and resets submission status to 'Pending' (L4812-4814). UNFIXED parts: (1) HMAC comparison at L4766 still uses `===` instead of crypto.timingSafeEqual; (2) submitCorrectionServer never re-runs duplicate checks (duplicateCheck/duplicateMatches) after correction; (3) when targetType === 'employee', it still does not sync corrected fields to the paired onboarding_submissions document. |
| `UDF-AUD-92` | **PARTIALLY FIXED** | `src/services/employeeService.ts` (`src/services/employeeService.ts:4710-4786, 4819-4844, 4934-4940`) | getEmployeeTimeline now queries correction_requests by targetId (L4713), reads requestedFieldDefinitions/requestedFields (L4724-4730), and fetches account_updates and resignations (L4744-4786), while searchAllEmployees filters results in memory by allowedSiteIds (L4934-4940). However, getEmployeeTimeline still does not fetch prior stint employee documents for previousEmployeeId, and searchAllEmployees (L4819-4844) still runs 8 unscoped queries. |
| `UDF-AUD-95` | **PARTIALLY FIXED** | `src/services/recycleBinService.ts`, `functions/index.js` (`src/services/recycleBinService.ts:121-197, functions/index.js:7873-7882`) | restoreFromRecycleBin (L121-144) removed the unvalidated client fallback, and permanentDeleteFromRecycleBin (L166-189) now purges soft-deleted vacancies on SITE/VACANCY/INVITE. However, restoreRecycleBinServer (functions/index.js:7873-7881) still unconditionally forces status: 'Open' on restored vacancies. |
| `UDF-AUD-96` | **PARTIALLY FIXED** | `src/services/employeeService.ts` (`src/services/employeeService.ts:4321-4379`) | _empLookupCache is now keyed by scopeKey (L4321-4328) and allowedSiteIds is chunked into groups of 10 with Promise.all (L4340-4350), fixing cross-scope cache leakage and 10-site truncation. However, L4348 still queries only where('currentSiteId', 'in', chunk) (ignoring siteId/assignedSiteIds), and L4364 still downloads the full employees collection when allowedSiteIds is omitted. |
| `UDF-AUD-101` | **PARTIALLY FIXED** | `firestore.rules` (`firestore.rules:422-446, 461-473, 556-560, 592-644`) | FIXED on 4 collections: `leave_balances` (`L461-472`) and `attendance` (`L616-621`) added `canStaffViewSite`; `complaints` (`L623-637`) now checks `GRIEVANCES_VIEW/RESOLVE/DELETE` + `canStaffViewSite`; `reward_redemptions` (`L639-644`) now checks `REWARDS_VIEW`/`REWARDS_MANAGE`. UNFIXED on 3 collections: `user_engagement` (`L593, 595, 601, 613`), `correction_requests` (`L558-559`), and `notifications` (`L423, 433, 435, 441`) still grant global read/write/delete access to any `isAdmin()` across all branches without granular permissions or `canStaffViewSite()`. |
| `UDF-AUD-102` | **PARTIALLY FIXED** | `App.tsx`, `components/AdminLeaveManagementPage.tsx` (`App.tsx:1938-1958, AdminLeaveManagementPage.tsx:115-125`) | App.tsx:1938-1951 now falls back to `getDoc(doc(db, 'leave_requests', requestId))` when deleting an approved leave not in `DataContext.leaveRequests`, so the leave balance refund executes. However, `AdminLeaveManagementPage.tsx` still does not remove the deleted item from `historicalRequests` local state after `onDeleteRequest`. |
| `UDF-AUD-104` | **PARTIALLY FIXED** | `src/services/employeeService.ts` (`src/services/employeeService.ts:2998-3000, 3050-3052, 3077-3078, 3186-3192`) | assignToSite (L2998-3000) now demotes existing PRIMARY assignments to SECONDARY; promoteEmployee (L3077-3078) defaults siteId/siteName to ''; and relieveFromSite (L3186-3192) now invokes relieveEmployee when newActive.length === 0. However, promoteEmployee (L3050-3052) still catches/swallows server errors (including permission-denied) and falls back to a direct client updateDoc. |
| `UDF-AUD-108` | **PARTIALLY FIXED** | `functions/index.js`, `src/contexts/NotificationContext.tsx` (`functions/index.js:8930-8980; src/contexts/NotificationContext.tsx:163-220`) | FIXED parts: (1) sendNotificationServer (L8931-8933) now rejects anonymous callers; (2) L8955-8957 blocks non-admins from ROLE: broadcasts and L8973-8980 prevents overwriting existing notification IDs via !existingSnap.exists; (3) NotificationContext.tsx (L168-171, L204-208) now uses readBy: arrayUnion(user.id) for broadcast notifications instead of mutating shared read: true, and markAllNotificationsAsRead (L185-186) now includes user.employeeId and user.portalId. UNFIXED part: markAllNotificationsAsRead (NotificationContext.tsx:184-191) still omits `ROLE:${user.roleId}` and `'ROLE:employee'` from myTargets, so role-targeted notifications are still ignored by Mark All as Read. |
| `UDF-AUD-113` | **PARTIALLY FIXED** | `components/BlogDashboardPage.tsx` (`BlogDashboardPage.tsx:106-111,136-143,207-209`) | BlogDashboardPage.tsx:106-111 now queries `safety_quizzes` with `orderBy("createdAt", "desc")` and indexes by epoch days (`Math.floor(Date.now() / 86400000) % list.length`), L136-143 restores `lastQuizDate === today` on reload, and L207-209 passes `userSiteId`/`userSiteName` on grievances. However, the leaderboard widget in BlogDashboardPage remains static/single-user. |
| `UDF-AUD-114` | **PARTIALLY FIXED** | components/BusinessSolutionsPage.tsx:56-92, 113-117, 330-358; src/routes/AppRoutes.tsx:290 | Proposal form now persists leads to `contact_messages` and renders `<SEOHead>`; however, `servicesList` is still hardcoded, `/services` still mounts `BusinessSolutionsPage`, and `<SEOHead>` passes invalid `canonicalPath` (see `UDF-AUD-471`). |
| `UDF-AUD-121` | **PARTIALLY FIXED** | `components/AdminMasterEmployeeListPage.tsx`, `components/AdminPortalPage.tsx` (`AdminMasterEmployeeListPage.tsx:922,952-956,1228; AdminPortalPage.tsx:266`) | AdminPortalPage.tsx:266 now checks `EMPLOYEES_VIEW_SENSITIVE_INFO`, AdminMasterEmployeeListPage.tsx:1228 prioritizes `joiningDate` over `timestamp`, and L952-956 scopes the Site Filter dropdown to `hasViewScopeAll \\|\\|effectiveAllowedSiteIds.includes(s.id)`. However, Export CSV (L922) still passes `filteredEmployees` (the current 25-row page only) to `onExport`. |
| `UDF-AUD-122` | **PARTIALLY FIXED** | `components/AdminStaffProfilePage.tsx`, `src/services/authService.ts` (`AdminStaffProfilePage.tsx:37-40,57-67,85-93; authService.ts`) | AdminStaffProfilePage.tsx:57-67 and L85-93 now check `s.supervisorId`, `s.supervisorIds`, and `sitesManaged`. However, `hasPermission` (L37-40) still ignores `userRole?.isDisabled` and `authUser.permissionOverrides`, and `authService.ts` still does not copy `profilePhotoURL` onto `authUser`. |
| `UDF-AUD-123` | **PARTIALLY FIXED** | `components/BlogPage.tsx`, `components/BlogsPage.tsx` (`BlogPage.tsx:145-147, BlogsPage.tsx:78, 141-143, 205`) | Fixed: BlogPage.tsx:145-147 filters private posts (`!p.isPrivate \\|\\|isStaffOrAdmin`), and BlogsPage.tsx:141-143 allows both `isEmployee \\|\\|isStaff` in the list view. Remaining: BlogsPage.tsx:78 still checks `if (found.isPrivate && !isEmployee)` (locking out Admins on direct post URLs), and L205 still reads `selectedPost?.coverImage` instead of `imageUrl`. |
| `UDF-AUD-126` | **PARTIALLY FIXED** | `components/AdminRoleManagementPage.tsx` (`AdminRoleManagementPage.tsx:720-738,1489,1523,1554`) | saveUserOverrides now persists `allowedPrefillFieldIds` (L726) and calls `refreshStaffClaims(updatedUser.id)` (L728). However, L724-727 still uses `setDoc(..., { merge: true })` on nested `permissionOverrides` (failing to delete keys reset to INHERIT), and L1523 still styles the active Hidden pill as `bg-red-50 text-white`. |
| `UDF-AUD-127` | **PARTIALLY FIXED** | `components/AdminStaffManagementPage.tsx` (`AdminStaffManagementPage.tsx:261-269,325-333,524-527`) | handleAddStaff (L268), saveStaffEdit (L332), and handleExecuteTransfer (L524-527) now call `refreshStaffClaims(...)` after updating `sitesManaged`, fixing stale claims. However, `saveStaffEdit` still only writes to Firestore without updating Firebase Auth email when email is edited. |
| `UDF-AUD-128` | **PARTIALLY FIXED** | `components/AdminSiteManagementPage.tsx` (`AdminSiteManagementPage.tsx:70-75,802-807,1309`) | hasManagePerm (L70-75) now checks `Permission.SITES_MANAGE`/`MANAGE_SITES` and `!userRole?.isDisabled`. However, Hierarchy View (L802-807) still renders Edit and Toggle Status buttons without checking `hasManagePerm`, and L1309 still dereferences `emp.data[...]` without optional chaining (`emp.data?.[...]`). |
| `UDF-AUD-129` | **PARTIALLY FIXED** | `components/AdminReviewSubmissionsPage.tsx` (`AdminReviewSubmissionsPage.tsx:860,864-875,2256,3099-3102`) | Printed Biodata Reg. No. (L860) now populates `sub.employeeId \\|\\|sub.regNo \\|\\|sub.id`, `canAssignId` (L2256) checks `!userRole?.isDisabled` (still omits `permissionOverrides`), and Details Modal (L3099-3102) filters `onboardingFieldVisibility !== "HIDDEN"`. However, `handlePrintBiodata` (L864-875+) still unconditionally prints photo, phone, Aadhaar, PAN, and bank details without checking `onboardingFieldVisibility`. |
| `UDF-AUD-130` | **PARTIALLY FIXED** | `components/AdminPortalPage.tsx` (`AdminPortalPage.tsx:387-444,539,849`) | navStructure (L387-424) now checks v2 permissions, `ADMIN_PORTAL_BGV_MANAGEMENT` (L849) permits `BGV_VENDOR`, and `ADMIN_PORTAL_TIMELINE_SEARCH` (L539) permits `EMPLOYEES_VIEW_TIMELINE`. However, `navStructure` L400 still hardcodes `visible: isSuperAdmin` for Employee Inquiry and L444 still omits `authUser` from the `useMemo` dependency array. |
| `UDF-AUD-131` | **PARTIALLY FIXED** | `components/AdminAccountUpdateManagementPage.tsx`, `src/services/requestService.ts` (`AdminAccountUpdateManagementPage.tsx:156-168; requestService.ts:132-140`) | subscribeToAccountUpdates (requestService.ts:132-140) now subscribes to the full `account_update_requests` collection (all statuses, not just Pending). However, AdminAccountUpdateManagementPage.tsx:156-168 still only checks `typeof selectedRequest.currentValue === "string"` / `typeof selectedRequest.requestedValue === "string"`, continuing to render `[object Object]` for `{ name, storagePath }` file upload objects. |
| `UDF-AUD-133` | **PARTIALLY FIXED** | `components/AdminLeaveManagementPage.tsx`, `src/contexts/DataContext.tsx` (`AdminLeaveManagementPage.tsx:115-126,128-164; DataContext.tsx:221-225`) | AdminLeaveManagementPage.tsx:115-126 now fetches historical requests on ALL/APPROVED/REJECTED instead of wiping them on ALL, and L128-153 computes balance directly from `selectedEmpRecord.leaveBalance` + `leavePolicy`. However, `DataContext.tsx:222` still falls back to `leaveBalancesRaw` when `employees` is empty, and switching to PENDING (L124) still resets `historicalRequests` to `[]`. |
| `UDF-AUD-134` | **PARTIALLY FIXED** | `components/AdminLegacySystemsPage.tsx` (`AdminLegacySystemsPage.tsx:182-214,255,465,475`) | handleFileUpload `useCallback` (L255) now includes `imports` in its dependency array `[logAction, imports]`, fixing Smart Merge. However, `.filter(Boolean)` at L207 still strips rows missing employeeId/fullName before L210-214 error collection (so `errors` is always `[]`), and L475 still restricts `accept=".csv,.txt"` while L465 advertises Excel. |
| `UDF-AUD-137` | **PARTIALLY FIXED** | `components/AdminAuditLogPage.tsx`, `firestore.rules` (`AdminAuditLogPage.tsx:14,17,21-83,94-97; firestore.rules:449-452`) | AdminAuditLogPage.tsx:14,94 now uses `const { user } = useAuth()` instead of undefined `authUser`, and `firestore.rules:451` now enforces `allow create, update, delete: if false;` on `audit_logs`. However, the hidden `Ctrl+Shift+Alt+Delete` privilege mode (L21-83) still exists in the UI, and `filterAction` (L17) still has no UI dropdown. |
| `UDF-AUD-138` | **PARTIALLY FIXED** | `components/AdminInvitesPage.tsx` (`AdminInvitesPage.tsx:182,189,222,248,341-342`) | Global `referredEmployees` queries (L341-342) now filter with `where("recruitedBy", "!=", null), limit(250)`. However, `activeSites` (L182) is still unscoped (`sites.filter(s => s.status === "Active")` ignoring `allowedSiteIds`), and `s.name === "Job Details"` remains at L189, 222, 248. |
| `UDF-AUD-150` | **PARTIALLY FIXED** | `utils/exportUtils.ts` (`utils/exportUtils.ts:22-25, 29-32, 66-70`) | exportEmployeesToCSV now merges emp.data/formData/profileData (L66-70) and extracts file object URLs (L29-32), BUT isSensitiveField (L22-25) still checks only 'aadhaar' (missing 'aadhar', 'uan', 'epfo', and 'esic'), leaving Aadhar/UAN/ESIC fields unmasked when canViewSensitive is false. |
| `UDF-AUD-160` | **PARTIALLY FIXED** | `src/services/auditService.ts` (`src/services/auditService.ts:44-69, 71-85`) | subscribeToAuditLogs (L73-79) now applies where('actorId', '==', filter.actorId) server-side before limit(limitCount); however, logSystemAction (L44-69) still maps actorOverride?.id to targetId (L64) and drops actorOverride.name. |
| `UDF-AUD-161` | **PARTIALLY FIXED** | `src/services/siteService.ts`, `firestore.rules` (`src/services/siteService.ts:29-66, firestore.rules:158`) | updateSiteDetails (L37-52) now uses runTransaction to prevent concurrent overwrites on single-site edits; however, all sites remain in a single settings/sites array, saveAllSites (L64) still uses non-transactional setDoc, and firestore.rules:158 still grants full settings/sites write access to any staff with SITES_EDIT_INFO. |
| `UDF-AUD-164` | **PARTIALLY FIXED** | `src/services/storageService.ts` (`src/services/storageService.ts:491-551`) | uploadProfilePhoto (L491-500) now writes avatar.jpg and supports userType: 'employees' \\|'staff_accounts' (though note regression NEW-B4-01 with getUploadUrl); however, compressImage (L535-545) still does not guard against canvas.toBlob returning null before calling new File([blob], ...). |
| `UDF-AUD-166` | **PARTIALLY FIXED** | `src/services/authService.ts` (`src/services/authService.ts:60-135`) | Step 2 (L68-73) now queries where('linkedUid', '==', firebaseUser.uid) on employees, and Step 3 (L87-93) checks isCandidateBlocked in memory before overwriting uid. However, Step 3 (L83) still queries linkedGoogleEmail with limit(1) without where('isActive', '==', true) (locking out active rejoined employees if a relieved stint returns first), and Step 4 (L114-129) still never queries where('uid', '==', firebaseUser.uid) on onboarding_submissions. |
| `UDF-AUD-175` | **PARTIALLY FIXED** | `src/contexts/NotificationContext.tsx`, `firestore.rules` (`NotificationContext.tsx:31-36, 161, 167-171, 204-208; firestore.rules:439`) | Fixed: BGV vendors excluded from `'all_admins'` (L31-33), broadcast read state now uses `readBy: arrayUnion(user.id)` instead of mutating shared `read: true` (L168-171, 205-208), and `sendNotification` deps fixed to `[user]` (L161). Remaining: site-scoped staff (`user.type === UserType.ADMIN`) still subscribe to global `'all_admins'` and `'admin'` broadcasts (L33-36). |
| `UDF-AUD-176` | **PARTIALLY FIXED** | `functions/index.js` (`functions/index.js:3077-3087, 4871-4889, 5015-5025, 5571-5581, 5960-5970, 6120-6130, 6324-6332, 6459-6467, 6526-6538, 7583-7595, 7905-7917, 8099-8111, 8268-8280, 8490-8500, 9170-9181`) | FIXED in 13 of 15 audit_logs write sites (processNoticePeriodExitsCron, submitCorrectionServer, onSubmissionCreated, processRequestReviewServer, approveOnboardingServer, relieveEmployeeServer, logClientAuditEvent, permanentDeleteEmployeeServer, restoreRecycleBinServer, deleteSiteServer, promoteEmployeeServer, bulkImportEmployeesServer, completeBgvReviewServer now include actionType, targetModule, details, and actorName). UNFIXED in 2 sites: rejoinEmployeeServer Path A (L6324-6332) and Path B (L6459-6467) still write only action: 'STATUS_CHANGE' and module: 'EMPLOYEES', omitting actionType and targetModule. |
| `UDF-AUD-180` | **PARTIALLY FIXED** | `functions/index.js` (`functions/index.js:4429-4497`) | FIXED part: onSettingsSitesWritten (L4490) now delegates to computeAndApplyUserClaims, which unions staff_accounts.sitesManaged with settings/sites (L4133-4151). UNFIXED parts: (1) L4474-4488 still only looks up supId via admin.auth().getUser(supId) and staff_accounts.doc(supId), failing when supervisorId is a username or employeeId; (2) L4489-4492 still never stamps claimsUpdatedAt on staff_accounts, so active browser sessions do not force-refresh ID tokens. |
| `UDF-AUD-188` | **PARTIALLY FIXED** | `scripts/clear-employee-test-data.mjs`, `scripts/check_user_exact.js`, `scripts/search_user_rest.mjs` (`scripts/clear-employee-test-data.mjs:39-45; scripts/check_user_exact.js:15-16; scripts/search_user_rest.mjs:21-25`) | FIXED in `scripts/search_user_rest.mjs:21-25` (removed hardcoded email; now reads `process.argv[2]`). UNFIXED in `scripts/clear-employee-test-data.mjs:39-45` (still checks `activeProject.includes('hr-portal-unique-delta') \\|\\|activeProject.includes('production')`, which is bypassed when `firebase use` outputs an alias like `default`) and `scripts/check_user_exact.js:15-16` (still hardcodes `arjosarka56r@gmail.com` and UID `FgWijMwhsWfMDGpYn5Alpv6tbw02`). |
| `UDF-AUD-190` | **PARTIALLY FIXED** | `App.tsx` (`App.tsx:2167-2209`) | Fixed: `rewriteStoragePaths` (L2193-2194) now rewrites plain string storage paths, and L2168-2173 moves both `onboarding/${subId}` and `onboarding/${linkedUid}`. Remaining: custom-token employees upload to `onboarding/${employeeId}` which is still never moved, and `oldPrefix` at L2202 only rewrites `onboarding/${subId}` (not `linkedUid` or `employeeId`). |
| `UDF-AUD-194` | **PARTIALLY FIXED** | `functions/index.js` (`functions/index.js:1424-1504`) | FIXED part: unlinkEmployeeGoogleAccount (L1430-1439) now blocks employees and anonymous callers by requiring an admin JWT claim (isCallerAdmin). UNFIXED / WEAKNESS: isCallerAdmin relies solely on JWT claims without checking token.isDisabled === true, EMPLOYEES_MANAGE_SECURITY permission, or site-scoping (sitesManaged), allowing any low-privilege branch staff member who knows an employee's default password to unlink any employee's Google account across branches; additionally, L1490-1494 omits deleting googleUid and never revokes refresh tokens. |
| `UDF-AUD-197` | **PARTIALLY FIXED** | GOOGLE_APPS_SCRIPT_v7.2.js:76-106, 140-143 | `verifyViaApi` now checks `staff_accounts/{uid}` and unblocks HR staff, but grants all 13 destructive Drive actions to any `Staff` user without granular permissions (see `UDF-AUD-461`). |
| `UDF-AUD-200` | **PARTIALLY FIXED** | `components/employee/DataCorrectionPage.tsx`, `src/services/employeeService.ts` (`DataCorrectionPage.tsx:167-175, src/services/employeeService.ts:5259-5260`) | Fixed on load: DataCorrectionPage.tsx:167-175 now calls `getCorrectionChallengeClient(token)` first before falling back to `getCorrectionRequest(token).catch(() => null)`. Remaining: `submitCorrectionResponse` in `src/services/employeeService.ts:5259-5260` still calls direct `getDoc(doc(db, CORRECTION_REQUESTS_COLLECTION, requestId))`, which throws `PERMISSION_DENIED` for non-staff under `firestore.rules`. |
| `UDF-AUD-203` | **PARTIALLY FIXED** | `src/services/employeeService.ts` (`src/services/employeeService.ts:4321-4350`) | _empLookupCache is now keyed by scopeKey (L4321-4328) and allowedSiteIds is chunked into groups of 10 (L4341-4350), fixing cross-scope cache leakage and truncation, though L4348 still queries only currentSiteId (not assignedSiteIds/siteId). |
| `UDF-AUD-207` | **PARTIALLY FIXED** | `src/services/employeeService.ts` (`src/services/employeeService.ts:1321-1324, 1408-1430, 1437`) | Removed where('needsProfileCompletion', 'in', [false, null]) in favor of in-memory filtering (L1323, L1437), fixing legacy docs. However, the catch fallback query (L1408-1430) still drops all site constraints (allowedSiteIds), causing PERMISSION_DENIED for site-scoped staff. |
| `UDF-AUD-208` | **PARTIALLY FIXED** | `src/services/employeeService.ts` (`src/services/employeeService.ts:4819-4844, 4877, 4901, 4935-4940`) | searchAllEmployees now checks Boolean(data.deletedAt \\|\\|data.isDeleted) for 'Recycle Bin' (L4877, L4901) and filters results in memory by allowedSiteIds (L4935-4940), but L4819-4844 still executes 8 unscoped collection-wide queries that fail firestore.rules for site-scoped staff. |
| `UDF-AUD-211` | **PARTIALLY FIXED** | `src/services/employeeService.ts` (`src/services/employeeService.ts:4538-4540, 4660-4689`) | getEmployeeTimeline now adds uid/linkedUid/portalId to relatedIds (L4538-4540) and wraps individual queries in .catch() (L4661, L4687), but still queries leave_requests and disciplinary_actions solely by where('employeeId', '==', rid) without querying uid or targetUserId. |
| `UDF-AUD-223` | **PARTIALLY FIXED** | `functions/index.js` (`functions/index.js:973-976, 1038-1058, 1089-1092`) | PARTIALLY FIXED: Relieved/disabled/blocked checks were added at L973-976 and `admin.auth().revokeRefreshTokens(authUid)` was added at L1089-1092. UNFIXED: L1038-1058 still scan `Object.values(profileData)` and `Object.values(storedData)` for any matching string when verifying `matchMobile` (L1040-1041), `matchAadhar` (L1050-1051), and `matchDob` (L1056-1057), allowing emergency-contact/relative values to satisfy identity verification. |
| `UDF-AUD-227` | **PARTIALLY FIXED** | `functions/index.js` (`functions/index.js:2896-2909, 2940-2948`) | PARTIALLY FIXED: `performHardDelete` now deletes the associated Firebase Auth user via `admin.auth().deleteUser(authUid)` at L2897-2905 before deleting `employees`/`onboarding_submissions`. UNFIXED: L2941-2948 still runs `await binDoc.ref.delete().catch(() => {})` on expired `recycle_bin` entries without purging underlying `SITE`, `VACANCY`, `INVITE`, or Storage targets. |
| `UDF-AUD-235` | **PARTIALLY FIXED** | `functions/index.js` (`functions/index.js:7712-7747, 7804-7837`) | PARTIALLY FIXED: `restoreRecycleBinServer` now enforces module-specific permissions for `SITE`, `DESIGNATION`, `VACANCY`, and `INVITE` (L7716-7727), enforces `callerSites` site-scoping for `EMPLOYEE` and `SUBMISSION` (L7730-7747), and in `case 'EMPLOYEE'` (L7805-7835) preserves relieved status via `wasRelieved` without reactivating relieved employees or re-enabling their Auth account. However, `SITE`, `VACANCY`, and `INVITE` restores still do not check `sitesManaged` against the item's `siteId` (L7730 only scopes `EMPLOYEE` and `SUBMISSION`). |
| `UDF-AUD-238` | **PARTIALLY FIXED** | `functions/index.js` (`functions/index.js:8945-8980`) | PARTIALLY FIXED: L8973-8980 now checks `existingSnap.exists` before accepting `clientProvidedId` (preventing blind overwrites). UNFIXED: L8946 still computes `isAdmin = isSuperAdmin \\|\\|token.isAdmin === true \\|\\|token.type === 'Staff' \\|\\|!!token.roleId` (treating any `roleId`, including guards/BGV vendors, as `isAdmin = true`), and L8952-8958 still permits any `isAdmin` to broadcast to `ROLE:role-super-admin` and any non-admin to spam `all_admins`/`admin`. |
| `UDF-AUD-239` | **PARTIALLY FIXED** | `functions/index.js` (`functions/index.js:399-477`) | PARTIALLY FIXED: `setStaffUserStatus` now calls `admin.auth().revokeRefreshTokens(uid)` when disabling (L423-426) and stamps `claimsUpdatedAt` on `staff_accounts`/`users` (L429-439). UNFIXED: Neither `setStaffUserStatus` (L413-422) nor `resetStaffUserPassword` (L463-471) blocks self-modification (`uid === request.auth.uid`) or checks whether the target account has `roleId === 'role-super-admin'`. |
| `UDF-AUD-249` | **PARTIALLY FIXED** | firestore.rules:674-683 | `recycle_bin` `allow read` now enforces `canStaffViewSite` and `allow update, delete, create` expanded regex to exclude `USER\|WORKFLOW`; however, `allow update, delete` still omits `canStaffViewSite` and `request.resource.data.itemType` validation (see `UDF-AUD-465`). |
| `UDF-AUD-250` | **PARTIALLY FIXED** | `firestore.rules` (`firestore.rules:462, 593, 617, 626, 640`) | FIXED on `leave_balances` (`L462`), `attendance` (`L617`), and `complaints` (`L626`), which now enforce `canStaffViewSite`. UNFIXED on `user_engagement` (`L593`, still unscoped `isAdmin()`) and `reward_redemptions` (`L640`, checks `REWARDS_VIEW` without `canStaffViewSite`). |
| `UDF-AUD-252` | **PARTIALLY FIXED** | `firestore.rules` (`firestore.rules:605-610`) | `user_engagement` `allow update` (`L605-610`) added `.size() == 10` and `.matches('^[0-9]{4}-[0-9]{2}-[0-9]{2}$')` to block malformed suffixes like `'2026-11-19a'`. HOWEVER, it still compares `lastVisitDate > resource.data.get('lastVisitDate', '')` with NO upper bound against `request.time`, so any employee can still increment `lastVisitDate` through future dates (`'2026-11-25'`, `'2026-11-26'`, ..., `'9999-12-31'`) in rapid requests to farm unlimited `+5` points. |
| `UDF-AUD-256` | **PARTIALLY FIXED** | `src/services/storageService.ts`, `src/services/authService.ts` (`src/services/storageService.ts:172-177, 243-263, 375-383, 390-419, 448-468, 500-505, src/services/authService.ts:415`) | Removed blocked direct uploadBytes fallbacks in uploadFile/uploadSubmissionDocument/uploadEmployeeDocument/uploadProfilePhoto, added revokeSecureURL (L375-383), and cleared sessionStorage on logout (authService.ts:415). However, getSecureURL (L243-263) still falls back to direct getBlob + URL.createObjectURL, and uploadDocumentWithProgress (L390-419) still uses direct uploadBytesResumable. |
| `UDF-AUD-258` | **PARTIALLY FIXED** | `src/utils/bulkImportUtils.ts`, `functions/index.js` (`src/utils/bulkImportUtils.ts:798-801, functions/index.js:8333`) | bulkImportUtils.ts:800 now passes importMode and defaultStatus in options to bulkImportEmployeesServer, but functions/index.js:8333 destructures only { generateIds, overwriteMode, idPrefix }, ignoring importMode and defaultStatus on the server. |
| `UDF-AUD-276` | **PARTIALLY FIXED** | `components/AdminWebsiteManager.tsx` (`AdminWebsiteManager.tsx:43-54,138-146`) | loadAttendanceRecords (L140) now bounds the query with `limit(200)`. However, `updatePortalConfigField` (L43-54) and other mutators still lack client-side permission guards and `logSystemAction` audit logging. |
| `UDF-AUD-324` | **PARTIALLY FIXED** | `functions/index.js` (`functions/index.js:1104-1211`) | PARTIALLY FIXED: `changeEmployeePassword` added `newPassword` length validation 6-72 (L1119-1121), disabled/inactive status check (L1149-1151, though omitting `isRelieved === true`), and `revokeRefreshTokens(authUid)` (L1200-1203). UNFIXED/REGRESSED: Rate limiting on `currentPassword` is broken — L1175 calls undefined `recordFailedAttempt(db, ...)` (throwing `ReferenceError`) and `checkAndIncrementFailedAttempts` is never called to enforce lockout. |
| `UDF-AUD-326` | **PARTIALLY FIXED** | `functions/index.js` (`functions/index.js:1813-1941`) | PARTIALLY FIXED: `adminControlEmployeeAuth` now revokes Firebase Auth refresh tokens on `reset_password` (L1824-1830), `unlink_google` (L1844-1847, also clearing custom claims), and `reset_to_default` (L1933-1939). UNFIXED: `update_email` (L1867-1876) still leaves `authProvider`/`linkedUid` desynced without revoking tokens, and none of the actions write a server-side `audit_logs` entry. |
| `UDF-AUD-394` | **PARTIALLY FIXED** | `components/AdminMasterEmployeeListPage.tsx`, `components/EmployeeFormPage.tsx`, `components/employee/DataCorrectionPage.tsx`, `src/utils/bulkImportUtils.ts` (`AdminMasterEmployeeListPage.tsx:1921-1925; EmployeeFormPage.tsx:1956; DataCorrectionPage.tsx:600; bulkImportUtils.ts:226`) | AdminMasterEmployeeListPage.tsx:1921-1925 now wraps `new RegExp(def.pattern)` in `try/catch`, but lacks ReDoS complexity guards, and `EmployeeFormPage.tsx:1956`, `DataCorrectionPage.tsx:600`, and `bulkImportUtils.ts:226` still construct `new RegExp(patternString)` directly. |
| `UDF-AUD-427` | **PARTIALLY FIXED** | firestore.rules:446-452 | Added `isRegisteredUser()`, `hasOnly(['readBy'])`, `hasAll`, and `size <= +1`, but still omits `readBy is list` and `request.auth.uid` membership check (see `UDF-AUD-469`). |
| `UDF-AUD-436` | **PARTIALLY FIXED** | functions/index.js:4753, 4809-4819, 4900-4929 | Added `email_verified === true` check at L4811-4812, but L4815 still checks dead `token.isDisabled` without Firestore/site checks and L4900-4929 remains non-transactional `db.batch()`. |
| `UDF-AUD-437` | **PARTIALLY FIXED** | functions/index.js:6229-6280 | Added `isDisabled`/`isActive` Firestore check and `origSiteId` check, but nested `origSiteId` inside `resolvedSiteId !== 'Unassigned'` (bypassable — see `UDF-AUD-467`). |
| `UDF-AUD-440` | **PARTIALLY FIXED** | src/services/driveService.ts:34, 46; src/services/employeeService.ts:1787-1795; functions/index.js:6909-6919 | `driveService.ts` strips display name, but `syncRecordToDriveAndSheetsCore` still queries `employees.doc(recordId)` directly and is called before `employees/{submissionId}` is created (see `UDF-AUD-468`). |
| `UDF-AUD-441` | **PARTIALLY FIXED** | firestore.indexes.json:3-16; src/services/statsService.ts:34 | Added composite index `employees (isActive ASC, isRelieved ASC)`, but `statsService.ts:34` still queries `where("isRelieved", "==", false)`, excluding legacy active employees missing `isRelieved`. |

### 4.3 Remaining MEDIUM Findings (94 Total: 49 UNFIXED, 45 PARTIALLY FIXED)

| ID | Status | File(s) & Lines (`udf23`) | Remaining Gap / Evidence |
| :--- | :--- | :--- | :--- |
| `UDF-AUD-17` | **UNFIXED** | `functions/index.js`, `components/employee/ProfileClaimPage.tsx`, `components/EmployeeFormPage.tsx` (`functions/index.js:514-542, 3128-3131, 3222-3238, 3261-3262; components/employee/ProfileClaimPage.tsx:88-103; components/EmployeeFormPage.tsx:831-855`) | All three sub-issues remain unfixed: (1) checkClaimDailyAttempts (functions/index.js:530-533) still checks 'if (newCount >= MAX_DAILY_ATTEMPTS)' before validating metrics at L3128, locking users out on their 3rd attempt; (2) claimEmployeeProfile (L3226, L3234, L3237) still throws metric-specific error messages ('The ${metric} you entered does not match our records.'), preserving the field-by-field oracle; (3) claimEmployeeProfile (L3261-3262) still mints a custom token with uid = submissionId \\|\\|trimmedId and authProvider: 'google', which ProfileClaimPage.tsx:89 signs into and EmployeeFormPage.tsx:831-854 ('if (!user.isAnonymous)') still treats as a Google-linked session, setting linkedUid = user.uid. |
| `UDF-AUD-52` | **UNFIXED** | `components/EmployeeLoginPage.tsx` (`components/EmployeeLoginPage.tsx:355, 364-374`) | EmployeeLoginPage.tsx:355 still renders `placeholder="Last 4 digits or full"` for Aadhaar Number, and Step 2 'Verify' (L364-373) still performs zero backend verification before advancing to Step 3 (`setResetStep(3)`). |
| `UDF-AUD-58` | **UNFIXED** | `components/AdminTimelineSearchPage.tsx` (`AdminTimelineSearchPage.tsx:45-60,88-90,115-124`) | AdminTimelineSearchPage.tsx still passes unsupported `text` and `icon` props to `<Button>` at L55-60 (`text={loading ? "Searching..." : "Search"}`) and L115-124 (`text="View Timeline"`, `icon={<Clock size={16} />}`), and `icon={<Search size={18} />}` to `<Input>` at L51, leaving buttons blank/unlabelled. |
| `UDF-AUD-109` | **UNFIXED** | `src/services/employeeService.ts`, `firestore.rules` (`src/services/employeeService.ts:3532-3605, firestore.rules:546`) | deleteAssociatedRecords still omits daily_quiz_logs and gamification_logs and still issues client-side deleteDoc calls on bgv_records (L3592), which firestore.rules:546 still restricts to isSuperAdmin(). |
| `UDF-AUD-119` | **UNFIXED** | `src/routes/AppRoutes.tsx`, `src/components/guards/AuthGuard.tsx` (`AppRoutes.tsx:194-198, 253-257; AuthGuard.tsx:41-49`) | When `appTarget === 'admin'` has an Employee session (or `appTarget === 'employee'` has an Admin session), AuthGuard.tsx:41-44 still redirects to `/employee/dashboard` or `/admin/dashboard`, which matches `/*` in the same subdomain target in an infinite loop. `AdDemoPage` (`/ad-demo`) still has no route in AppRoutes.tsx. |
| `UDF-AUD-154` | **UNFIXED** | `components/common/CookieConsent.tsx`, `components/common/ProgressBar.tsx`, `components/common/TagInput.tsx` (`CookieConsent.tsx:21-29, ProgressBar.tsx:31, TagInput.tsx`) | CookieConsent.tsx:21-29 still writes `'declined'` to `localStorage` without any consumer reading it, ProgressBar.tsx:31 still uses `key={sectionName}`, and TagInput.tsx still has no `onBlur` handler to commit typed text. |
| `UDF-AUD-159` | **UNFIXED** | `components/common/PublicHeader.tsx` (`PublicHeader.tsx:24-30, 52`) | PublicHeader.tsx:24-30 still renders `{ path: '/dashboard', label: 'Dashboard' }` and hides 'Careers' and 'Business Services' for logged-in Employees, and L52 still executes `navigate('/' + path)` for `#hash` links. |
| `UDF-AUD-170` | **UNFIXED** | `public/sw.js`, `vite.config.ts` (`public/sw.js:1-15; vite.config.ts:74-133`) | `public/sw.js:1-14` is unchanged and still calls `self.registration.unregister()` followed by `clients.forEach((client) => client.navigate(client.url))` at `L12` on activation. `vite.config.ts:78` still emits `sw-v2.js` for `admin`, allowing `public/sw.js` to be copied into `dist-admin/sw.js` alongside it. |
| `UDF-AUD-182` | **UNFIXED** | `components/employee/AttendanceCalendar.tsx` (`components/employee/AttendanceCalendar.tsx:59-74`) | `handlePrevMonth` (L59-65) and `handleNextMonth` (L68-74) still call `d.setMonth(d.getMonth() ± 1)` without calling `d.setDate(1)` first, overflowing February and 30-day months on the 31st. |
| `UDF-AUD-183` | **UNFIXED** | `components/employee/EmployeeAccountUpdatePage.tsx` (`components/employee/EmployeeAccountUpdatePage.tsx:214-220`) | `displayValue` (L214-220) still only checks `value instanceof File` and `typeof value === 'string'`, falling through to `String(value)` (`"[object Object]"`) for Firestore file metadata objects `{ storagePath, driveUrl }`. |
| `UDF-AUD-184` | **UNFIXED** | `components/EmployeeDashboardPage.tsx` (`components/EmployeeDashboardPage.tsx:714, 721`) | Breadcrumb at L714 still defines `{ label: 'Employee', path: '/employee' }` and passes `path as AppView` to `navigateTo` (L721), which expects an `AppView` enum (`AppView.EMPLOYEE_DASHBOARD`). |
| `UDF-AUD-185` | **UNFIXED** | `components/ServicesPage.tsx`, `src/routes/AppRoutes.tsx` (`ServicesPage.tsx:34-49, 82; AppRoutes.tsx:290`) | `renderIcon` (ServicesPage.tsx:34-49) still omits `PawPrint`, `Car`, `Calendar`, and `Cpu`, L82 still hardcodes `AdSenseUnit slot="5555555555"`, and AppRoutes.tsx:290 still redirects `/services` to `/business`. |
| `UDF-AUD-186` | **UNFIXED** | `src/utils/capacitor-utils.ts` (`src/utils/capacitor-utils.ts:6-24`) | isNativeApp() (L6-8) and isAndroid() (L10-12) remain hardcoded to return false. |
| `UDF-AUD-187` | **UNFIXED** | `src/utils/createAdmin.js` (`src/utils/createAdmin.js:10, 42, 48`) | createAdmin.js still imports '../firebase/config.js' (L10), assigns roleId: 'role-hr-manager' (L42), and writes to legacy 'staff' collection (L48). |
| `UDF-AUD-189` | **UNFIXED** | `src/constants/defaults.ts`, `App.tsx` (`src/constants/defaults.ts:182-183, 196, 222, App.tsx:1071-1077`) | defaults.ts still uses labels "Father's Name", "Mother's Name", "ESIC No", and "Passport Size Photo", and App.tsx:1071-1077 still shadows defaultEditableFields with a conflicting local array. |
| `UDF-AUD-219` | **UNFIXED** | `src/services/employeeService.ts` (`src/services/employeeService.ts:4223, 4240`) | verifyEmployeeLogin still runs client-side updateDoc(doc.ref, { uid }) on onboarding_submissions (L4223) and employees (L4240). |
| `UDF-AUD-220` | **UNFIXED** | `src/services/employeeService.ts` (`src/services/employeeService.ts:3692-3695`) | getEmployeeRecordCounts still returns 1 unconditionally whenever ctx.submissionId is truthy (L3693) without verifying the document exists in onboarding_submissions. |
| `UDF-AUD-228` | **UNFIXED** | `functions/index.js` (`functions/index.js:3490-3605`) | UNFIXED: `resolveUsernameToEmail` remains unauthenticated, still reads spoofable `rawReq.headers['x-forwarded-for']` (L3492) into the per-instance in-memory `lookupRateLimits` Map (L3495), returns `{ email }` directly (L3597), and checks only `data.isActive !== false` (L3524, L3541, L3559, L3574, L3591) while omitting `isDisabled === true`. |
| `UDF-AUD-236` | **UNFIXED** | `functions/index.js` (`functions/index.js:7986-7999`) | UNFIXED: `deleteSiteServer` (L7987-7990) still only queries `employees` by `where('siteId', '==', siteId)` and `where('currentSiteId', '==', siteId)`, omitting `where('assignedSiteIds', 'array-contains', siteId)`. |
| `UDF-AUD-237` | **UNFIXED** | `functions/index.js` (`functions/index.js:8378-8385`) | UNFIXED: `bulkImportEmployeesServer` (L8379-8382) still generates missing Employee IDs via `Math.floor(100000 + Math.random() * 900000)` without checking `employees`/`onboarding_submissions` or earlier rows in the same batch for collisions. |
| `UDF-AUD-240` | **UNFIXED** | `functions/index.js` (`functions/index.js:484-542`) | UNFIXED: Both `checkAndIncrementFailedAttempts` (L484-507) and `checkClaimDailyAttempts` (L514-542) still perform non-transactional `attemptsRef.get()` followed by `attemptsRef.set(...)`, allowing concurrent requests to race and bypass lockout thresholds. |
| `UDF-AUD-243` | **UNFIXED** | `functions/index.js` (`functions/index.js:3566-3579`) | UNFIXED: `resolveUsernameToEmail` legacy fallback at L3567-3571 still scans only `.limit(100)` documents from `staff_accounts`, `staff`, and `users`. |
| `UDF-AUD-244` | **UNFIXED** | `functions/index.js` (`functions/index.js:2025-2028, 2294-2295`) | UNFIXED: Both `getSecureDocumentURL` (L2025-2027) and `getBatchSignedViewUrls` (L2294-2295) still check only `docSite = docData.siteId \\|\\|docData.currentSiteId \\|\\|''` against `staffSites`, ignoring `docData.assignedSiteIds`. |
| `UDF-AUD-245` | **UNFIXED** | `functions/index.js` (`functions/index.js:288-301`) | UNFIXED: `createStaffUser` checks email collisions across 6 queries at L289-300 but still never checks `username` or `usernameLower` uniqueness in `staff_accounts`, `staff`, or `users`. |
| `UDF-AUD-248` | **UNFIXED** | `firestore.rules` (`firestore.rules:204, 251`) | `employees` (`L204`) and `onboarding_submissions` (`L251`) still begin with `allow get: if resource == null \\|\\|...`, allowing unauthenticated callers to enumerate existing document IDs via differential responses (null vs `PERMISSION_DENIED`). |
| `UDF-AUD-253` | **UNFIXED** | `firestore.rules` (`firestore.rules:455-458`) | `match /roles/{roleId}` (`L456`) still sets `allow read: if isRegisteredUser();`, exposing all internal admin RBAC definitions and permission keys to every employee. |
| `UDF-AUD-255` | **UNFIXED** | `storage.rules` (`storage.rules:27-31, 35-45`) | `isValidUpload()` is still defined as unused dead code at `storage.rules:27-31`, while `allow write: if false;` (`L37`) and `allow read, write: if false;` (`L44`) deny all direct client storage writes. |
| `UDF-AUD-260` | **UNFIXED** | `src/utils/bulkImportUtils.ts` (`src/utils/bulkImportUtils.ts:884, 981-986`) | Client-side bulk import still writes formData[unitFieldId] = siteName (L884) instead of siteId and populates only { personalDetails: { fullName, phoneNumber } } into profileData (L981-986). |
| `UDF-AUD-271` | **UNFIXED** | `src/services/adminService.ts`, `src/services/siteService.ts` (`src/services/adminService.ts:153-156, src/services/siteService.ts:62-66`) | updateSites delegates to saveAllSites(sites), which still writes settings/sites directly via non-transactional setDoc (siteService.ts:64). |
| `UDF-AUD-279` | **UNFIXED** | `src/utils/fileSessionStore.ts` (`src/utils/fileSessionStore.ts:35-40, 155-170`) | getOrGenerateKey still generates a fresh random AES-GCM key when sessionStorage is empty (L35-40) without clearing stale encrypted entries from IndexedDB, so getFileFromSession still silently fails decryption across tabs/restarts. |
| `UDF-AUD-283` | **UNFIXED** | `vercel.json`, `netlify.toml` (`vercel.json:1-13, netlify.toml:1-12`) | Neither `vercel.json` nor `netlify.toml` adds security headers (`CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`) and both still catch-all rewrite `/*` to `/index.html`. |
| `UDF-AUD-289` | **UNFIXED** | `components/AdminWorkflowConfigPage.tsx` (`AdminWorkflowConfigPage.tsx:154-166`) | addClientIdDefinition (L156) still generates IDs via `Math.random().toString(36).substr(2, 9)` and mutates React state via `setPortalConfig` without explicit save feedback or crypto UUIDs. |
| `UDF-AUD-290` | **UNFIXED** | `components/AdminInvitesPage.tsx` (`AdminInvitesPage.tsx:303,500,605-609`) | handleGenerateInvite (L500) still writes `createdBy: authUser.id \\|\\|auth.currentUser?.uid \\|\\|"unknown"` (mismatched with L303 which queries `auth.currentUser?.uid \\|\\|authUser.id`), and reactivation (L605-609) still toggles `isReusable: true` directly. |
| `UDF-AUD-291` | **UNFIXED** | `components/AdminInvitesPage.tsx` (`AdminInvitesPage.tsx:464-477,486-487,589,595-596,615,624`) | AdminInvitesPage.tsx still uses blocking native `alert()` dialogs for validation/errors (L464-477, 589, 615, 624) and lacks past-date validation on `customExpiryDate` (L486-487, 595-596). |
| `UDF-AUD-292` | **UNFIXED** | `components/AdminStaffManagementPage.tsx` (`AdminStaffManagementPage.tsx:228,263-266,325-331,367-368,472-507`) | AdminStaffManagementPage.tsx still performs sequential `updateDoc`/`setDoc` writes across `staff_accounts` and `settings/sites` without a Firestore `writeBatch` or transaction. |
| `UDF-AUD-293` | **UNFIXED** | `components/AdminStaffManagementPage.tsx` (`AdminStaffManagementPage.tsx:319-328`) | saveStaffEdit (L319-328) still spreads the entire `editingStaff` object (`const { password, ...updates } = editingStaff`) into `setDoc(doc(db, "staff_accounts", editingStaff.id), { ...updates, sitesManaged: sitesToSave }, { merge: true })`. |
| `UDF-AUD-294` | **UNFIXED** | `components/AdminRoleManagementPage.tsx` (`AdminRoleManagementPage.tsx:741-750`) | filteredUsers (L743, 747-749) still calls `.toLowerCase()` directly on `user.username`, `user.name`, and `user.email` without null guards. |
| `UDF-AUD-299` | **UNFIXED** | `components/AdminAccountUpdateManagementPage.tsx` (`AdminAccountUpdateManagementPage.tsx:96,261-275,281-315`) | Line 96 still checks `userRole?.name.toLowerCase().includes("field officer")`, and Revert (L261-275), Reject (L282), Approve (L294), and Direct Final Approval (L302) buttons still lack in-flight loading/disabled state. |
| `UDF-AUD-301` | **UNFIXED** | `src/context/AuthContext.tsx` (`src/context/AuthContext.tsx:40, 65-76`) | `onAuthStateChanged` (L40) still reads `localStorage.getItem('portalType')` without checking `window.location.hostname`, allowing stale `portalType` to misresolve profiles across subdomains. |
| `UDF-AUD-302` | **UNFIXED** | `src/context/AuthContext.tsx` (`src/context/AuthContext.tsx:135-148`) | Real-time `staff_accounts` listener (L135-148) still only syncs `roleId`, `sitesManaged`, `permissionOverrides`, and `isDisabled`, ignoring live `name` and `email` updates. |
| `UDF-AUD-304` | **UNFIXED** | `components/BlogPage.tsx`, `components/BlogsPage.tsx`, `components/CareersPage.tsx` (`BlogPage.tsx:108, BlogsPage.tsx:166, CareersPage.tsx:49`) | Public vacancy cards still pass raw `vacancy.title` as `?role=` without matching against `site.allowedDesignations` or `postField.options`. |
| `UDF-AUD-306` | **UNFIXED** | `src/utils/promotionLetterGenerator.ts` (`src/utils/promotionLetterGenerator.ts:38-40, 268-277`) | printPromotionLetter still calls window.open('', '_blank', 'width=850,height=1100') without 'noopener' (L269), writes HTML via document.write() (L274), and loads external Google Fonts (L38-40). |
| `UDF-AUD-310` | **UNFIXED** | `components/AdminPortalPage.tsx`, `src/context/AuthContext.tsx` (`AdminPortalPage.tsx:289,299,524,546,813,822; AuthContext.tsx`) | AdminPortalPage.tsx persists `activeTimelineEmployeeId` in `sessionStorage` at L299, 524, 546, 822, while `AuthContext.tsx` never clears `activeTimelineEmployeeId` or `sessionStorage` on logout. |
| `UDF-AUD-311` | **UNFIXED** | `components/AdminInvitesPage.tsx` (`AdminInvitesPage.tsx:82-91`) | AdminInvitesPage.tsx:82-91 still restores `adminInvitesActiveTab` from `sessionStorage` (and `?subtab=`) without checking whether the current user has permission for the restored tab (e.g., `GENERATE` requires `canCreateInvites`). |
| `UDF-AUD-319` | **UNFIXED** | `components/AdminReviewSubmissionsPage.tsx` (`AdminReviewSubmissionsPage.tsx:1520-1535`) | handleConfirmApproval (L1520-1535) still enforces duplicate-submission and active-employee hard blocking solely in the client UI via `alert()`. |
| `UDF-AUD-359` | **UNFIXED** | `components/SectionItem.tsx` (`components/SectionItem.tsx:88-96`) | moveField (L90-96) still computes `currentIndex` and `newIndex` from `sortedFields` and passes those indices directly to `onReorderFields(section.id, currentIndex, newIndex)`. |
| `UDF-AUD-367` | **UNFIXED** | `src/services/authService.ts` (`src/services/authService.ts:425-436`) | getCurrentUser timeout callback (L428-433) still resolves null without calling unsubscribe(), leaking the onAuthStateChanged listener if the timeout fires first. |
| `UDF-AUD-393` | **UNFIXED** | `tsconfig.json` (`tsconfig.json:2-28`) | `tsconfig.json` still omits `"strict": true`, `"noImplicitAny": true`, and `"strictNullChecks": true`. |
| `UDF-AUD-409` | **UNFIXED** | `src/services/notificationService.ts` (`src/services/notificationService.ts:78-82`) | snap.docChanges() still unconditionally executes notifMap.delete(change.doc.id) on 'removed' changes after the snap.forEach loop. |
| `UDF-AUD-44` | **PARTIALLY FIXED** | `App.tsx`, `components/AdminLeaveManagementPage.tsx`, `src/contexts/DataContext.tsx` (`App.tsx:1096-1137, AdminLeaveManagementPage.tsx:146-152, DataContext.tsx:239-289`) | AdminLeaveManagementPage.tsx:148-152 clamps `remaining` with `Math.max(0, remaining)` and DataContext.tsx:285-289 adjusts `total = remaining + used` only when `hasExplicitBalance` is true, preventing some negative displays, but `used = Math.max(0, total - remaining)` at AdminLeaveManagementPage.tsx:149 still inflates `used` to `total + daysTaken` whenever Firestore stores a negative `leaveBalance.<type>` from uninitialized `FieldValue.increment(-daysTaken)`. |
| `UDF-AUD-51` | **PARTIALLY FIXED** | `components/LegacyClaimModal.tsx`, `components/AdminLegacySystemsPage.tsx`, `functions/index.js` (`LegacyClaimModal.tsx:32; AdminLegacySystemsPage.tsx:255; functions/index.js:3228-3250`) | claimEmployeeProfile (functions/index.js:3228-3235) now accepts both full bank account number and last 4 digits (`normStored.endsWith(normProvided)`), and AdminLegacySystemsPage.tsx:255 includes `imports` in handleFileUpload deps. However, claimEmployeeProfile (L3245-3250) still sets `claimed: true` immediately upon verification before `/join` form submission. |
| `UDF-AUD-89` | **PARTIALLY FIXED** | `components/AdminGrievancesPage.tsx`, `firestore.rules` (`AdminGrievancesPage.tsx:76,116-158,196-210; firestore.rules:180,623-644`) | firestore.rules:623-644 now enforces GRIEVANCES_VIEW/RESOLVE/DELETE with site isolation on complaints and REWARDS_VIEW/MANAGE on reward_redemptions. However, firestore.rules:180 still allows any `isAdmin()` to read/update/delete `contact_messages`, AdminGrievancesPage.tsx:116-158 still opens all 3 listeners on mount without pagination, and L200-201 fails open on rewards when siteId is missing or allowedSiteIds is empty. |
| `UDF-AUD-90` | **PARTIALLY FIXED** | `functions/index.js` (`functions/index.js:4170-4209, 4332-4335, 4472-4496`) | FIXED parts: (1) FIRESTORE_RULES_PERMS (L4170-4191) now includes VACANCIES_POST, SUBMISSIONS_REJECT, EMPLOYEES_ACTION_RELIEVE/REJOIN/RESTORE, EMPLOYEES_EDIT_PROFILE, EMPLOYEES_MANAGE_SECURITY, GRIEVANCES_*, and REWARDS_* (still omits SUBMISSIONS_VIEW and SUBMISSIONS_PREVIEW_DOCS); (2) onSettingsSitesWritten (L4490) now passes targetDocId and targetDocData to computeAndApplyUserClaims. UNFIXED parts: (1) L4207-4209 still silently .pop()-truncates tail permissions when claims exceed 900 bytes; (2) onRoleWritten (L4332-4335) still queries only staff_accounts and staff, skipping users; (3) onSettingsSitesWritten (L4474-4488) still fails when supervisorId is a username, employeeId, or document in users/staff. |
| `UDF-AUD-110` | **PARTIALLY FIXED** | `src/utils/applyValidationRules.ts`, `components/AdminRecycleBinPage.tsx` (`src/utils/applyValidationRules.ts:32-89, 171`) | applyValidationRules.ts now uses allowedPattern: 'alphanumeric_special' for name/bank/branch fields (L34-89) and uses { merge: true } on setDoc (L171), and AdminRecycleBinPage.tsx includes VACANCY; however, AdminRecycleBinPage.tsx still omits a filter tab for ROLE items. |
| `UDF-AUD-120` | **PARTIALLY FIXED** | `src/services/employeeService.ts`, `scripts/search-user.js` (`src/services/employeeService.ts:73-110, scripts/search-user.js:2`) | scripts/search-user.js:2 now imports fs; however, resolveEmployeeDoc (employeeService.ts:73-110) still only checks doc ID, employeeId, portalId, and submissionId—never querying uid or linkedUid. |
| `UDF-AUD-124` | **PARTIALLY FIXED** | `components/AdminWorkflowConfigPage.tsx` (`AdminWorkflowConfigPage.tsx:31-35,376,382,390-395`) | addLevel (L31-35) now filters `roles.filter(r => !r.isDisabled)` when selecting the default role for a new level. However, L376 and L382 still pass `undefined` when clearing `minLength`/`maxLength`, and `isRequiredByDefault` (L390-395) is still not auto-applied when creating sites. |
| `UDF-AUD-140` | **PARTIALLY FIXED** | `components/BulkImportModal.tsx`, `components/AdminMasterEmployeeListPage.tsx` (`BulkImportModal.tsx:62-63,135-138,178-185; AdminMasterEmployeeListPage.tsx:2515-2519`) | BulkImportModal.tsx:135-138 now alerts and halts on duplicate check failure instead of silently importing. However, AdminMasterEmployeeListPage.tsx:2518 still passes unfiltered `sites` to BulkImportModal, L62-63 still uses `sheet_to_csv` + `parseCSV`, and `handleClose` (L178-185) still omits `setDuplicateConflicts([])`. |
| `UDF-AUD-142` | **PARTIALLY FIXED** | `components/common/DocumentCaptureModal.tsx` (`DocumentCaptureModal.tsx:147-163, 231-248, 255-263`) | Fixed: `handleFileChange` (L255-263) now enforces `maxSizeMB` and image MIME type. Remaining: `capturePhoto` (L231-248) still lacks a `video.videoWidth === 0 \\|\\|video.videoHeight === 0` guard (producing `0x0` `'data:,'` canvas), and `enumerateDevices()` (L147-163) still runs before `getUserMedia()`. |
| `UDF-AUD-143` | **PARTIALLY FIXED** | `components/events/EmployeeTimelinePage.tsx` (`EmployeeTimelinePage.tsx:71, 83-106`) | Fixed: `getBgColor` (L71) added `case 'RESIGNATION'`, `displayName` (L87, L90) checks Form Builder UUID `7debf274-baee-4bac-a137-4b4b46719874`, and `displaySite` (L105) checks `currentSiteId`. Remaining: `displayDesignation` (L95-100) still omits Form Builder UUID `db307195-cf54-4a6e-9056-f3974b050c4d`. |
| `UDF-AUD-147` | **PARTIALLY FIXED** | `src/utils/subUnitUtils.ts` (`src/utils/subUnitUtils.ts:46-69, 102-114`) | buildSubUnitLookupMap (L55-64) added compounded siteKey::subKey entries, but still writes flat map.set(subKey, ...) (L53, L61) that overwrites collisions, and neither buildSubUnitLookupMap nor resolveLocation filters out Inactive sites or sub-units. |
| `UDF-AUD-153` | **PARTIALLY FIXED** | `components/PrivacyPolicyPage.tsx`, `components/TermsOfServicePage.tsx`, `components/AboutPage.tsx` (`PrivacyPolicyPage.tsx:32, TermsOfServicePage.tsx:32, AboutPage.tsx:120`) | Fixed: PrivacyPolicyPage.tsx:32 and TermsOfServicePage.tsx:32 now navigate to `/careers` on 'Careers' click. Remaining: AboutPage.tsx:120 still falls back to hardcoded `'15,000+'` Active Guards. |
| `UDF-AUD-155` | **PARTIALLY FIXED** | `components/employee/EmployeeEngagementHub.tsx` (`EmployeeEngagementHub.tsx:109-119, 123-138, 148`) | Fixed: payday countdown (L123-138) returns `0` cleanly on the 7th using midnight-to-midnight diff, and `handleQuizSubmit` (L109-119) merges only quiz metadata without overwriting server `completedQuizzes` or adding points on server error. Remaining: L148 (`empSiteId`) still omits Form Builder site UUID fallback. |
| `UDF-AUD-156` | **PARTIALLY FIXED** | `components/employee/EmployeeDisciplinaryPage.tsx`, `src/components/common/SecureDocumentLink.tsx`, `components/LegacyClaimModal.tsx` (`EmployeeDisciplinaryPage.tsx:76-79, SecureDocumentLink.tsx:32-34, LegacyClaimModal.tsx`) | Fixed: SecureDocumentLink.tsx:32-34 now safely extracts `.storagePath`/`.path`/`.url` from object values so EmployeeDisciplinaryPage no longer crashes on object `document`. Remaining: LegacyClaimModal.tsx still does not wrap `signInWithCustomToken` in `lockSession()`/`unlockSession()`. |
| `UDF-AUD-162` | **PARTIALLY FIXED** | `src/services/statsService.ts`, `firestore.rules` (`src/services/statsService.ts:29-53, firestore.rules:166`) | firestore.rules:166 now allows isAdmin() to write settings/public_stats, and statsService.ts:34 added where('isRelieved', '==', false); however, it still does not exclude deletedAt/isDeleted, drops legacy active employees lacking isRelieved: false, and lacks a composite index (isActive, isRelieved) in firestore.indexes.json. |
| `UDF-AUD-167` | **PARTIALLY FIXED** | `src/services/engagementService.ts` (`src/services/engagementService.ts:247-257, 336-345`) | markAttendanceForDate (L248-257) now uses deterministic doc ID `${userId}_${date}` with setDoc(..., { merge: true }); however, submitComplaint (L336-345) still never checks Form Builder UUID 52ae217b-2602-4337-a1cd-a1f9bd36a4b0 for siteId. |
| `UDF-AUD-168` | **PARTIALLY FIXED** | `src/utils/aadhaarParser.ts` (`src/utils/aadhaarParser.ts:34-44, 71-84, 143, 308-390`) | parseAadhaarText (L71-84) now parses Year of Birth: YYYY; however, addressRegex (L143) still uses (?=\d{6}) which truncates addresses on 6-digit door/plot numbers, and neither extractTextFromPDF (L34-44) nor removePdfPassword (L308-390) calls pdf.destroy(). |
| `UDF-AUD-214` | **PARTIALLY FIXED** | `src/services/employeeService.ts` (`src/services/employeeService.ts:2582-2590, 2615`) | restoreEmployee (L2582-2589) now preserves wasRelieved (setting isActive: !wasRelieved, isRelieved: wasRelieved, status: wasRelieved ? 'Relieved' : 'Active'); however, L2615 still calls restoreEmployeeFolderFromRecycleBin. |
| `UDF-AUD-259` | **PARTIALLY FIXED** | `src/utils/bulkImportUtils.ts` (`src/utils/bulkImportUtils.ts:592-607`) | checkForDatabaseDuplicates now queries top-level phoneNumber (L594-595) instead of personalDetails.phoneNumber, but still does not query top-level aadhaarNumber or panNumber. |
| `UDF-AUD-263` | **PARTIALLY FIXED** | `components/AdminCorrectionRequestsPage.tsx` (`AdminCorrectionRequestsPage.tsx:63-70,144-155,375,387`) | Line 153 now null-guards `(req.createdBy \\|\\|"System").toLowerCase()`, and Revoke/Delete buttons (L375,387) are gated by `canRevokeCorrection`/`canDeleteCorrection`. However, `filteredRequests` (L144-155) still lacks `allowedSiteIds` site scoping. |
| `UDF-AUD-264` | **PARTIALLY FIXED** | `components/AdminDraftsManagementPage.tsx` (`AdminDraftsManagementPage.tsx:102-105,129-135`) | getDraftName (L102-105) now checks Form Builder UUID `7debf274-baee-4bac-a137-4b4b46719874` first. However, the page still lacks `allowedSiteIds` site scoping on `filteredDrafts`. |
| `UDF-AUD-275` | **PARTIALLY FIXED** | `components/AdminGrievancesPage.tsx` (`AdminGrievancesPage.tsx:76,196-210,233-245`) | filteredRewards (L200-202) added a site check and filteredInquiries (L234) checks `if (!canViewInquiries) return []`. However, L200-201 still fails open when `allowedSiteIds` is `[]` or `r.siteId` is missing, and `canViewInquiries` (L76) still grants B2B `contact_messages` access to `Permission.GRIEVANCES_VIEW`. |
| `UDF-AUD-281` | **PARTIALLY FIXED** | `src/services/bgvService.ts` (`src/services/bgvService.ts:161-162, 304-310`) | syncBgvCandidates now updates siteId and siteName on existing bgv_records when an active employee transfers sites (L304-307). However, the isRelieved update at L308-310 is unreachable dead code because L161-162 filters out all employees with isActive === false \\|\\|isRelieved === true. |
| `UDF-AUD-287` | **PARTIALLY FIXED** | `components/AdminDisciplinaryPage.tsx` (`AdminDisciplinaryPage.tsx:38,88,96,142`) | Line 88/96 now defaults `siteId` to `""` instead of `undefined`. However, L38 still initializes `incidentDate` using UTC `new Date().toISOString().split("T")[0]`, and L142 still checks `userRole?.name.toLowerCase().includes("field officer")`. |
| `UDF-AUD-288` | **PARTIALLY FIXED** | `components/AdminDisciplinaryPage.tsx` (`AdminDisciplinaryPage.tsx:122-125`) | Line 124 now rejects records with missing `action.siteId` (`if (!action.siteId \\|\\|!allowedSiteIds.includes(action.siteId)) return false;`). However, the outer condition at L123 (`allowedSiteIds && allowedSiteIds.length > 0`) still fails open when `allowedSiteIds` is `[]`. |
| `UDF-AUD-295` | **PARTIALLY FIXED** | `components/AdminRecycleBinPage.tsx`, `src/services/recycleBinService.ts` (`AdminRecycleBinPage.tsx:114,129-134; recycleBinService.ts:216-217`) | subscribeToRecycleBin (recycleBinService.ts:216-217) now adds `limit(maxLimit)` (default 100), and AdminRecycleBinPage.tsx:129-134 added client-side site filtering. However, L129 (`allowedSiteIds.length > 0`) and L131 (`if (itemSiteId && ...)`) still fail open when `allowedSiteIds` is `[]` or `itemSiteId` is empty. |
| `UDF-AUD-308` | **PARTIALLY FIXED** | `src/services/siteService.ts` (`src/services/siteService.ts:29-66`) | updateSiteDetails (L37-52) now uses runTransaction, but saveAllSites (L62-66) still uses a non-transactional setDoc. |
| `UDF-AUD-312` | **PARTIALLY FIXED** | `firestore.indexes.json` (`firestore.indexes.json:146-152, 188-194, 254-261, 280-286`) | Added 3 of 4 requested composite indexes: `leave_requests (employeeId, status)` (L188-194), `bgv_records (siteId, status, createdAt DESC)` (L254-261), and `audit_logs (actorId, timestamp DESC)` (L280-286). Still missing `employees (isActive, siteId, joiningDate)` (only `(isActive, siteId)` at L146-152 was added). |
| `UDF-AUD-313` | **PARTIALLY FIXED** | `components/AdminBgvManagementPage.tsx` (`AdminBgvManagementPage.tsx:252-270`) | AdminBgvManagementPage.tsx:263 now checks exact `recVendorId === authId` first and fails closed on empty vendor (L253-255). However, L264-266 still retains substring `.includes(authName)` / `.includes(authEmail)` / `.includes(authUsername)`, so a vendor named "Alpha" can still match "Alpha Omega Services". |
| `UDF-AUD-315` | **PARTIALLY FIXED** | `src/components/auth/SetupAccountPage.tsx` (`SetupAccountPage.tsx:29-44,69-80`) | handleGoogleLink (L29-44) and handleSetPassword (L69-80) now fall back across `employeeId \\|\\|portalId \\|\\|id \\|\\|submissionId` and throw a visible error instead of silently no-oping when missing. However, neither handler refreshes the Firebase Auth ID token (`getIdToken(true)`) after linking/setting password. |
| `UDF-AUD-317` | **PARTIALLY FIXED** | `components/AdminMasterEmployeeListPage.tsx` (`AdminMasterEmployeeListPage.tsx:255-264,283-284,302-304`) | Column preferences are now scoped per user via `masterListColumnPrefs_${authUser?.id \\|\\|"default"}` (L256, 283-284). However, `isVisible` (L302) still treats an empty Set (`userVisibleColumns.size > 0`) as "show all columns". |
| `UDF-AUD-330` | **PARTIALLY FIXED** | `functions/index.js` (`functions/index.js:3310-3325, 3421-3433`) | PARTIALLY FIXED: `getSystemMetrics` now restricts access to SuperAdmin (`token.isSuperAdmin === true \\|\\|token.roleId === 'role-super-admin'` at L3310) and replaced hardcoded `buildMinutes`/`containerStorage` constants with `0` and `storageBytes \\|\\|0` (L3431-3432). UNFIXED: L3427-3428 still returns fabricated formulas `storageUploads: Math.round((writes \\|\\|0) * 0.1)` and `storageDownloads: Math.round((reads \\|\\|0) * 0.15)` under `isMock: false`. |
| `UDF-AUD-331` | **PARTIALLY FIXED** | `functions/index.js` (`functions/index.js:3442-3486`) | PARTIALLY FIXED: `checkForgotPasswordEmployeeStatus` removed spoofable `rawReq.headers['x-forwarded-for']` at L3444 (now using `rawReq.ip \\|\\|rawReq.connection?.remoteAddress`). UNFIXED: It still relies on an in-memory per-instance rate-limit Map (L3447) and still returns `{ exists, isActive, needsProfileCompletion, hasSecurityQuestion, securityQuestion }` to unauthenticated callers (L3475-3481). |
| `UDF-AUD-334` | **PARTIALLY FIXED** | `functions/index.js` (`functions/index.js:4288-4309`) | PARTIALLY FIXED: `refreshAdminClaims` now queries Firestore `staff_accounts`/`users` to verify active status and `roleId === 'role-super-admin'` (L4289-4301) and stamps `claimsUpdatedAt` on `staff_accounts/{targetUid}` (L4308). UNFIXED: It still does not call `admin.auth().revokeRefreshTokens(targetUid)` when privileges are revoked or downgraded. |
| `UDF-AUD-342` | **PARTIALLY FIXED** | `src/services/driveService.ts` (`src/services/driveService.ts:10-77`) | renameEmployeeFolder (L31-39), approveEmployeeFolder (L41-50), and createEmployeeFolder (L52-61) now invoke syncEmployeeToGoogleDriveServer (though rename/approve pass folder names instead of recordIds — see NEW-B4-02), while 9 of the 12 exported functions remain silent no-ops. |
| `UDF-AUD-346` | **PARTIALLY FIXED** | `src/services/blogService.ts` (`src/services/blogService.ts:23-45`) | getBlogPosts (L23) now excludes anonymous sessions via !auth.currentUser.isAnonymous, but L28, L31, and L40 still execute unbounded getDocs without limit(). |
| `UDF-AUD-350` | **PARTIALLY FIXED** | `src/utils/subUnitUtils.ts` (`src/utils/subUnitUtils.ts:46-69`) | buildSubUnitLookupMap now adds compounded siteKey::subKey entries (L55-64), but still writes flat map.set(subKey, ...) (L53, L61) that silently overwrites collisions, and bulkResolveSubUnits (L85) only looks up the flat key. |
| `UDF-AUD-355` | **PARTIALLY FIXED** | `components/common/PublicHeader.tsx` (`PublicHeader.tsx:26, 123, 206`) | Desktop dropdown (L123) and mobile menu (L206) portal buttons now redirect via `window.location.href` to `https://admin.udfonline.in/dashboard` or `https://employee.udfonline.in/dashboard`. However, top nav `navItems` for Employees (L26) still uses SPA `navigate('/dashboard')`. |
| `UDF-AUD-386` | **PARTIALLY FIXED** | `scripts/search_user_rest.mjs` (`scripts/search_user_rest.mjs:3, 21-25`) | Hardcoded personal Gmail (`arjosarka56r@gmail.com`) was removed and replaced with `process.argv[2]` (`L21-25`), but `FIREBASE_PROJECT_ID = 'hr-portal-unique-delta'` remains hardcoded at `L3`. |
| `UDF-AUD-392` | **PARTIALLY FIXED** | `package.json` (`package.json:25, 37`) | `package.json:37` upgraded `xlsx` from `0.19.3` to `https://cdn.sheetjs.com/xlsx-0.20.3/xlsx-0.20.3.tgz`, fixing the old 0.19.3 parser CVEs, but still installs from a third-party CDN tarball URL and `package.json:25` still pins pre-release `@codetrix-studio/capacitor-google-auth@^3.4.0-rc.4`. |
| `UDF-AUD-405` | **PARTIALLY FIXED** | `src/services/websiteService.ts` (`src/services/websiteService.ts:129-139`) | updateWebsiteConfig now strips top-level undefined entries and uses { merge: true } (L132-135), but does not recursively strip nested undefined or validate contactEmail/services. |
| `UDF-AUD-412` | **PARTIALLY FIXED** | `src/services/authService.ts` (`src/services/authService.ts:412-423`) | logoutUser now calls sessionStorage.clear() (L415) in addition to clearing portalType and fileSessionStore, but still does not remove localStorage keys like activeTimelineEmployeeId, adminInvitesActiveTab, or onboarding_savedDraftId. |
| `UDF-AUD-448` | **PARTIALLY FIXED** | components/AdminWebsiteManager.tsx:138-146; firestore.indexes.json:124-136 | Added `where('siteId', 'in', siteIds)` query, but falls open when `allowedSiteIds` is `[]` (`UDF-AUD-472`) and lacks composite index `(siteId ASC, date DESC)` (`UDF-AUD-463`). |
| `UDF-AUD-450` | **PARTIALLY FIXED** | functions/index.js:6722-6731 | Migrates UID points when `!engSnap.exists`, but still deletes `uidEngSnap.ref` unconditionally when both docs exist (see `UDF-AUD-474`). |
| `UDF-AUD-455` | **PARTIALLY FIXED** | src/services/bgvService.ts:151-167, 313-315 | Retains relieved employees in `existingMap` when passed in, but self-fetch mode (`L151`) still queries `where('isActive', '==', true)`. |

### 4.4 Remaining LOW Findings (16 Total: 4 UNFIXED, 12 PARTIALLY FIXED)

| ID | Status | File(s) & Lines (`udf23`) | Remaining Gap / Evidence |
| :--- | :--- | :--- | :--- |
| `UDF-AUD-19` | **UNFIXED** | `src/utils/createAdmin.js`, `scripts/check_user_exact.js`, `scripts/inspect_test_data.js`, `functions/index.js`, `src/utils/bulkImportUtils.ts` (`src/utils/createAdmin.js:10, scripts/check_user_exact.js:1, scripts/inspect_test_data.js:1, functions/index.js:21, src/utils/bulkImportUtils.ts:545`) | All four issues remain: createAdmin.js:10 still imports '../firebase/config.js', check_user_exact.js:1 and inspect_test_data.js:1 still import '../functions/node_modules/firebase-admin/lib/index.js', functions/index.js:21 still retains fallback salt 'UDF_PORTAL_SALT_2026_!!', and bulkImportUtils.ts:545 still uses Math.random() for employee ID generation. |
| `UDF-AUD-242` | **UNFIXED** | `functions/index.js` (`functions/index.js:2825-2840`) | UNFIXED: `autoDeleteRecycleBin` still hardcodes `const remainingWrites = 20000 - todayWrites - 2000;` (L2826) and drops `maxAllowedDeletes = 500` on Monitoring API failure (L2839). |
| `UDF-AUD-303` | **UNFIXED** | `vite.config.ts` (`vite.config.ts:114-122`) | `vite.config.ts:114-122` still sets `maximumFileSizeToCacheInBytes: 4 * 1024 * 1024` and only ignores `**/Admin*.js` and `**/admin*.js` for `public` builds, continuing to precache `vendor-excel` (`xlsx`) and `vendor-pdf` (`pdf-lib`/`pdfjs-dist`). |
| `UDF-AUD-419` | **UNFIXED** | `components/common/DocumentCaptureModal.tsx` (`components/common/DocumentCaptureModal.tsx:147-163`) | `navigator.mediaDevices.enumerateDevices()` is still called inside `useEffect` before `getUserMedia()` grants camera permission, so device `label` strings remain empty on first open. |
| `UDF-AUD-272` | **PARTIALLY FIXED** | `src/services/adminService.ts` (`src/services/adminService.ts:259-296`) | seedInitialData now checks collection(db, ROLES_COLLECTION) (L270) instead of settings/roles, but still completely ignores the defaultStaff parameter (L265). |
| `UDF-AUD-307` | **PARTIALLY FIXED** | `src/services/vacancyService.ts` (`src/services/vacancyService.ts:13-25, 81-91`) | getVacancies() (L17, L19) and getOpenVacancies() (L86) now include limit(100), but still omit orderBy(...). |
| `UDF-AUD-316` | **PARTIALLY FIXED** | `components/ContactPage.tsx` (`ContactPage.tsx:52-95`) | Added anti-spam honeypot field (L53-61) and strict client-side length/format validation (L63-86), though `handleSubmit` still writes directly to `contact_messages` without CAPTCHA or server-side rate limiting. |
| `UDF-AUD-348` | **PARTIALLY FIXED** | `src/utils/migrationHelper.ts` (`src/utils/migrationHelper.ts:10-22`) | createInitialAdmin (L12) now writes to 'staff_accounts' instead of legacy 'staff', but still omits usernameLower and isDisabled. |
| `UDF-AUD-349` | **PARTIALLY FIXED** | `src/utils/resilientFetch.ts` (`src/utils/resilientFetch.ts:11-30`) | resilientFetch now checks err?.name === 'AbortError' \\|\\|init?.signal?.aborted before sleeping (L18) and after sleeping (L24), but still lacks a default request timeout. |
| `UDF-AUD-353` | **PARTIALLY FIXED** | `utils/imageScanner.ts` (`utils/imageScanner.ts:15, 63, 75`) | checkImageBlurry now guards if (count === 0) return { score: 0, isBlurry: false } (L63), preventing NaN division by zero; however, JSDoc (L15) still states threshold 12.0 while L75 hardcodes 50.0. |
| `UDF-AUD-382` | **PARTIALLY FIXED** | `components/PrivacyPolicyPage.tsx`, `components/TermsOfServicePage.tsx` (`PrivacyPolicyPage.tsx:32, TermsOfServicePage.tsx:32`) | Fixed 'Careers' link on both legal pages to `navigate('/careers')` (L32), though both pages still render a custom `<nav>` rather than `<PublicHeader />`. |
| `UDF-AUD-387` | **PARTIALLY FIXED** | `scripts/comprehensive_scanner.cjs`, `scripts/backup_current_state.ps1` (`scripts/comprehensive_scanner.cjs:7-8, 156; scripts/backup_current_state.ps1:2, 22, 35`) | `scripts/comprehensive_scanner.cjs:7-8` replaced the hardcoded `C:/Users/muthy/...` path with `path.resolve(__dirname, '..')`, but `L156` still hardcodes `file:///z:/UDF_SUBDOMAINS${f.file}#L${f.lineNum}`. `scripts/backup_current_state.ps1` is completely unfixed and still hardcodes `z:\HR PORTAL\backups` (`L2`), `z:\HR PORTAL\$item` (`L22`), and `z:\HR PORTAL` (`L35`). |
| `UDF-AUD-397` | **PARTIALLY FIXED** | `components/AdminVacancyManager.tsx`, `components/BlogPage.tsx` (`AdminVacancyManager.tsx:334; BlogPage.tsx:423-424`) | AdminVacancyManager.tsx:334 now sets `rel="noopener noreferrer"` and validates `/^https?:\/\//i`. However, `BlogPage.tsx:423-424` still uses `target="_blank" rel="noreferrer"` without `noopener`. |
| `UDF-AUD-400` | **PARTIALLY FIXED** | `components/AdminStaffManagementPage.tsx` (`AdminStaffManagementPage.tsx:245-258`) | handleAddStaff (L245) raised minimum password length to 8 characters, but still creates accounts with an admin-typed plaintext password without enforcing complexity or forcing a first-login password change. |
| `UDF-AUD-413` | **PARTIALLY FIXED** | `components/AdminStaffProfilePage.tsx` (`AdminStaffProfilePage.tsx:78-82`) | reportingHierarchy (L79) now excludes disabled/inactive staff (`s.isDisabled === true \\|\\|(s as any).isActive === false`), but L81 still identifies Field Officers by hardcoded role name substring `"field officer"` or ID `"role-field-officer"`. |
| `UDF-AUD-417` | **PARTIALLY FIXED** | `src/utils/googleAuthHelper.ts` (`src/utils/googleAuthHelper.ts:64-67, 84-87`) | getGoogleCredentialSafely now calls deleteApp(secApp) on the happy path (L64-67, L84-87), but omits a finally block so any error or popup dismissal still leaks the 'GoogleLinkerApp' instance (see NEW-B4-05). |

## 5. Newly Discovered Regressions & Findings (`UDF-AUD-461` – `UDF-AUD-478`)

### 5.1 Executive Summary Table (`UDF-AUD-461` – `UDF-AUD-478`)

| ID | Severity | Category | Target File(s) | Exact Lines | Summary |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `UDF-AUD-461` | **CRITICAL** | Security Vulnerability / Authorization Regression | `GOOGLE_APPS_SCRIPT_v7.2.js` | `GOOGLE_APPS_SCRIPT_v7.2.js:99-103, 124-152, 387-398` | Any `Staff` user (including BGV vendors and read-only viewers) can execute all 13 destructive Google Drive `adminActions`, including permanent Trash-bypassing deletion (`permanent_delete_employee`). |
| `UDF-AUD-462` | **CRITICAL** | Security Vulnerability / Authorization & Site-Scoping Bypass | `functions/index.js` | `functions/index.js:3916-3917, 3956-3971` | `getUploadUrl` `context === 'employee'` and `'profile'` short-circuit on stale JWT `isAdmin` without Firestore `isDisabled` or `sitesManaged` checks, and `'profile'` matches `staff_accounts` on unverified email. |
| `UDF-AUD-463` | **HIGH** | Broken Feature / Missing Composite Index Regression | `firestore.indexes.json`, `components/AdminWebsiteManager.tsx` | `firestore.indexes.json:124-136`; `components/AdminWebsiteManager.tsx:140-143` | Missing composite index `attendance (siteId ASC, date DESC)` breaks the `UDF-AUD-448` site-scoped attendance query. |
| `UDF-AUD-464` | **HIGH** | Rules / Claims Mismatch | `firestore.rules`, `functions/index.js` | `firestore.rules:591, 598`; `functions/index.js:4201-4222` | `INVITES_SET_EXPIRY` is enforced in `firestore.rules:591, 598` but omitted from `FIRESTORE_RULES_PERMS`, making it permanently `false` for non-SuperAdmins. |
| `UDF-AUD-465` | **HIGH** | Security Vulnerability / Authorization & Privilege Escalation | `firestore.rules` | `firestore.rules:674-683` | `recycle_bin` `allow update, delete` omits `canStaffViewSite` and fails to prevent mutating `itemType` to `STAFF`/`ROLE`/`USER`/`WORKFLOW`. |
| `UDF-AUD-466` | **HIGH** | Workflow Bypass & Leave Balance Integrity Bug | `functions/index.js` | `functions/index.js:5318-5325, 5397-5470` | `processRequestReviewServer` allows forward level-jumping via unvalidated `REVERT` `targetLevel` and double leave-balance deduction on replayed `APPROVE`. |
| `UDF-AUD-467` | **HIGH** | Security Vulnerability / Cross-Branch Authorization Bypass | `functions/index.js` | `functions/index.js:6119, 6266-6280` | `rejoinEmployeeServer` `origSiteId` authorization is bypassed by passing `siteId: 'Unassigned'` (and nullified when `relieveEmployeeServer` wipes `currentSiteId`). |
| `UDF-AUD-468` | **HIGH** | Broken Feature / Incomplete `UDF-AUD-440` Fix | `functions/index.js`, `src/services/employeeService.ts`, `src/services/driveService.ts` | `functions/index.js:6907-6920`; `src/services/employeeService.ts:1787-1795, 1805`; `src/services/driveService.ts:34, 46-50` | Approval Drive sync still fails with `Record ${empId} not found` because `syncRecordToDriveAndSheetsCore` only checks doc IDs and is invoked before `employees/{submissionId}` is created. |
| `UDF-AUD-469` | **HIGH** | Security Vulnerability / Incomplete `UDF-AUD-427` Fix | `firestore.rules` | `firestore.rules:446-452` | `notifications` broadcast `allow update` omits `readBy is list` and `request.auth.uid` membership checks, allowing any registered user to spoof another user's UID in `readBy`. |
| `UDF-AUD-470` | **HIGH** | Security Vulnerability / Cross-Role Data Exposure | `firestore.rules` | `firestore.rules:536-542, 556-562` | `bgv_records` `allow read` and `allow update` grant access to *any* `isAuthenticated()` user whose `token.name` or unverified `token.email` matches `vendorName`. |
| `UDF-AUD-471` | **HIGH** | TypeScript Build Error / Prop Mismatch Regression | `components/BusinessSolutionsPage.tsx`, `src/components/common/SEOHead.tsx` | `components/BusinessSolutionsPage.tsx:113-117`; `src/components/common/SEOHead.tsx:3-9` | `BusinessSolutionsPage` passes `canonicalPath="/business"` to `<SEOHead>`, which requires `canonicalUrl: string`, breaking TypeScript compilation. |
| `UDF-AUD-472` | **HIGH** | Broken Feature / Fail-Open Site-Scoping Regression | `components/AdminWebsiteManager.tsx` | `components/AdminWebsiteManager.tsx:138-146` | `AdminWebsiteManager` `loadAttendanceRecords` falls through to an unscoped `attendance` query when a non-SuperAdmin has `allowedSiteIds = []`. |
| `UDF-AUD-473` | **MEDIUM** | Security Vulnerability / Incomplete Session Revocation | `functions/index.js` | `functions/index.js:1864-1880` | `adminControlEmployeeAuth` (`unlink_google`) deletes `googleUid` from Firestore but omits `d.googleUid` from `prevUids` token revocation. |
| `UDF-AUD-474` | **MEDIUM** | Data Loss Bug / Incomplete `UDF-AUD-450` Fix | `functions/index.js` | `functions/index.js:6722-6731` | `completeTrainingQuizServer` unconditionally deletes `user_engagement/{uid}` even when `user_engagement/{targetDocId}` already exists, destroying UID-keyed points. |
| `UDF-AUD-475` | **MEDIUM** | Data Integrity / Google Sheets Range Mismatch | `functions/index.js` | `functions/index.js:7186-7243` | `appendSubmissionToSheetsServer` constructs a 47-column row (`A:AU`) but appends to `range: 'Sheet1!A:Z'` (26 columns). |
| `UDF-AUD-476` | **MEDIUM** | UX / Deep-Link Query Loss Regression | `src/components/guards/AuthGuard.tsx`, `src/routes/AppRoutes.tsx` | `src/components/guards/AuthGuard.tsx:30-35`; `src/routes/AppRoutes.tsx:187` | Admin deep-link redirects (`/admin/login?redirect=...`) lose their `?redirect=` parameter on `admin.udfonline.in` due to `<Navigate to="/" replace />`. |
| `UDF-AUD-477` | **MEDIUM** | Authorization / Fail-Open Site-Scoping Filter | `components/AdminCorrectionRequestsPage.tsx` | `components/AdminCorrectionRequestsPage.tsx:155-159` | `AdminCorrectionRequestsPage` fails open when a correction request lacks `siteId` and `currentSiteId`, exposing unscoped requests to all site-restricted staff. |
| `UDF-AUD-478` | **MEDIUM** | UI Authorization Mismatch & Inactive Sub-Unit Leak | `components/AdminPortalPage.tsx`, `components/AdminSiteManagementPage.tsx` | `components/AdminPortalPage.tsx:506, 787`; `components/AdminSiteManagementPage.tsx:775-788` | Two sidebar-vs-route permission mismatches in `AdminPortalPage` (`EMPLOYEES_MANAGE`, `SITES_EDIT_INFO`), plus inactive sub-units rendered unfiltered in `AdminSiteManagementPage` Hierarchy View. |

### 5.2 Detailed Breakdown & Copy-Paste `diff` Patches (`UDF-AUD-461` – `UDF-AUD-478`)

#### `UDF-AUD-461` — Any `Staff` user (including BGV vendors and read-only viewers) can execute all 13 destructive Google Drive `adminActions`, including permanent Trash-bypassing deletion (`permanent_delete_employee`).

- **Severity:** **CRITICAL**
- **Category:** Security Vulnerability / Authorization Regression
- **Target File(s):** `GOOGLE_APPS_SCRIPT_v7.2.js`
- **Exact Lines (`udf23`):** `GOOGLE_APPS_SCRIPT_v7.2.js:99-103, 124-152, 387-398`
- **Root Cause & Line Trace:** To unblock HR staff in `udf23`, `verifyViaApi` (`L99-103`) now sets `isStaff = !isDisabled && (isSuperAdmin || userType === 'Admin' || userType === 'Staff')`, and `doPost` (`L141`, `L148`) permits `authInfo.isSuperAdmin || authInfo.isStaff` for all 13 `adminActions` (including `permanent_delete_employee`, `delete_employee`, `block_employee`, `approve_employee`, `relieve_employee`, `rejoin_employee`) and `submit_to_form`. There is no exclusion for restricted roles (`role-bgv-vendor`, `role-security-guard`, `role-viewer`), no granular role permission check, and `permanentDeleteAction` (`L390-393`) calls `Drive.Files.remove(folderId)` on any matching `folderName` without enforcing `ROOT_FOLDER_ID` containment or SuperAdmin-only access.
- **Real-World Impact:** Any low-privilege staff user (such as an external BGV vendor or read-only viewer) can permanently destroy any employee Drive folder—or even top-level portal folders—bypassing Google Drive Trash with no recovery.
- **Recommended Remediation (`diff`):**

```diff
--- a/GOOGLE_APPS_SCRIPT_v7.2.js
+++ b/GOOGLE_APPS_SCRIPT_v7.2.js
@@ -98,8 +98,10 @@ function verifyViaApi(idToken) {
         }
         var roleId = userDoc.fields && userDoc.fields.roleId && userDoc.fields.roleId.stringValue;
         var userType = userDoc.fields && userDoc.fields.type && userDoc.fields.type.stringValue;
+        var isRestrictedRole = (roleId === 'role-security-guard' || roleId === 'role-bgv-vendor' || roleId === 'role-viewer');
         isSuperAdmin = (!isDisabled && (roleId === 'role-super-admin' || roleId === 'super-admin' || userType === 'SuperAdmin'));
-        isStaff = !isDisabled && (isSuperAdmin || userType === 'Admin' || userType === 'Staff');
+        isStaff = !isDisabled && !isRestrictedRole && (isSuperAdmin || userType === 'Admin' || userType === 'Staff');
       }
     } catch (err) {}
 
@@ -137,9 +139,13 @@ function doPost(e) {
       'rejoin_employee'
     ];
 
+    var superAdminOnlyActions = ['permanent_delete_employee'];
     var isAdministrative = adminActions.indexOf(data.action) !== -1;
     if (isAdministrative && !authInfo.isSuperAdmin && !authInfo.isStaff) {
       return reply({ success: false, error: "Forbidden: Only authorized HR Administrators can execute folder management actions" });
+    }
+    if (superAdminOnlyActions.indexOf(data.action) !== -1 && !authInfo.isSuperAdmin) {
+      return reply({ success: false, error: "Forbidden: Only SuperAdmin can permanently delete Drive folders" });
     }
```

#### `UDF-AUD-462` — `getUploadUrl` `context === 'employee'` and `'profile'` short-circuit on stale JWT `isAdmin` without Firestore `isDisabled` or `sitesManaged` checks, and `'profile'` matches `staff_accounts` on unverified email.

- **Severity:** **CRITICAL**
- **Category:** Security Vulnerability / Authorization & Site-Scoping Bypass
- **Target File(s):** `functions/index.js`
- **Exact Lines (`udf23`):** `functions/index.js:3916-3917, 3956-3971`
- **Root Cause & Line Trace:** Although `udf23` hardened `context === 'admin'` (`L4066-4073`) to enforce site scoping and restrict fallback uploads, `context === 'employee'` (`L3916-3917`) and `context === 'profile'` (`L3956-3957`) still immediately set `isAuthorized = true` whenever `request.auth.token.isAdmin || request.auth.token.isSuperAdmin` is present, with zero live Firestore `staff_accounts` `isDisabled` check, zero `sitesManaged` check, and zero vendor role exclusion. Additionally, the new `staff_accounts` ownership branch in `context === 'profile'` (`L3960-3971`) authorizes uploads when `sData.email.toLowerCase() === request.auth.token.email.toLowerCase()` (`L3964`) without checking `request.auth.token.email_verified === true` or `sData.isDisabled !== true`.
- **Real-World Impact:** A site-restricted or recently disabled staff member can bypass `context === 'admin'` site isolation simply by calling `getUploadUrl` with `context: 'employee'` or `'profile'` to overwrite any employee's or staff member's Storage files across any branch.
- **Recommended Remediation (`diff`):**

```diff
--- a/functions/index.js
+++ b/functions/index.js
@@ -3913,9 +3913,18 @@ exports.getUploadUrl = secureOnCall(async (request) => {
             if (!employeeId) throw new functions.https.HttpsError('invalid-argument', 'Invalid employee path.');
 
-            // Allow if caller is Admin or SuperAdmin
-            if (request.auth.token && (request.auth.token.isAdmin || request.auth.token.isSuperAdmin)) {
-                isAuthorized = true;
+            // Enforce live Firestore staff status & site scoping (do not bypass via context === 'employee')
+            if (request.auth.token && request.auth.token.isSuperAdmin === true) {
+                const saSnap = await db.collection('staff_accounts').doc(uid).get();
+                if (!saSnap.exists || (saSnap.data().isDisabled !== true && saSnap.data().isActive !== false)) {
+                    isAuthorized = true;
+                }
+            } else if (request.auth.token && request.auth.token.isAdmin === true) {
+                const saSnap = await db.collection('staff_accounts').doc(uid).get();
+                const saData = saSnap.exists ? saSnap.data() : null;
+                if (saData && saData.isDisabled !== true && saData.isActive !== false && saData.roleId !== 'role-bgv-vendor') {
+                    const empCheck = await resolveEmployeeDocAdmin(db, employeeId);
+                    const empSite = empCheck ? (empCheck.data().siteId || empCheck.data().currentSiteId || '') : '';
+                    const staffSites = Array.isArray(saData.sitesManaged) ? saData.sitesManaged : [];
+                    const perms = Array.isArray(request.auth.token.permissions) ? request.auth.token.permissions : [];
+                    if (perms.includes('EMPLOYEES_VIEW_SCOPE_ALL') || (empSite && staffSites.includes(empSite))) {
+                        isAuthorized = true;
+                    }
+                }
             } else if (employeeId === uid) {
                 isAuthorized = true;
             } else {
@@ -3953,16 +3962,19 @@ exports.getUploadUrl = secureOnCall(async (request) => {
 
             if (employeeId === uid) {
                 isAuthorized = true;
-            } else if (request.auth.token && (request.auth.token.isSuperAdmin === true || request.auth.token.isAdmin === true)) {
-                isAuthorized = true;
+            } else if (request.auth.token && request.auth.token.isSuperAdmin === true) {
+                const saSnap = await db.collection('staff_accounts').doc(uid).get();
+                if (!saSnap.exists || (saSnap.data().isDisabled !== true && saSnap.data().isActive !== false)) {
+                    isAuthorized = true;
+                }
             } else {
                 // Check staff_accounts (UDF-AUD-15)
                 const staffCheck = await db.collection('staff_accounts').doc(employeeId).get();
                 if (staffCheck.exists) {
                     const sData = staffCheck.data() || {};
                     if (
-                        (sData.email && request.auth.token.email && sData.email.toLowerCase() === request.auth.token.email.toLowerCase()) ||
+                        sData.isDisabled !== true && sData.isActive !== false && (
+                        (sData.email && request.auth.token.email && request.auth.token.email_verified === true && sData.email.toLowerCase() === request.auth.token.email.toLowerCase()) ||
                         sData.uid === uid ||
                         sData.userId === uid ||
-                        staffCheck.id === uid
+                        staffCheck.id === uid)
                     ) {
                         isAuthorized = true;
                     }
```

#### `UDF-AUD-463` — Missing composite index `attendance (siteId ASC, date DESC)` breaks the `UDF-AUD-448` site-scoped attendance query.

- **Severity:** **HIGH**
- **Category:** Broken Feature / Missing Composite Index Regression
- **Target File(s):** `firestore.indexes.json`, `components/AdminWebsiteManager.tsx`
- **Exact Lines (`udf23`):** `firestore.indexes.json:124-136`; `components/AdminWebsiteManager.tsx:140-143`
- **Root Cause & Line Trace:** To fix `UDF-AUD-448`, `components/AdminWebsiteManager.tsx:140-143` was updated to query `query(collection(db, 'attendance'), where('siteId', 'in', siteIds), orderBy('date', 'desc'), limit(200))` for site-scoped admins. However, `firestore.indexes.json:124-136` only defines `(userId ASC, date ASC)` on `attendance`. Cloud Firestore requires a composite index on `(siteId ASC, date DESC)` for an `in` filter paired with `orderBy('date', 'desc')`.
- **Real-World Impact:** Every site-scoped admin loading Attendance Logs in `AdminWebsiteManager` receives a Firestore `FAILED_PRECONDITION: The query requires an index` error and sees an empty table.
- **Recommended Remediation (`diff`):**

```diff
--- a/firestore.indexes.json
+++ b/firestore.indexes.json
@@ -134,6 +134,19 @@
                 }
             ]
         },
+        {
+            "collectionGroup": "attendance",
+            "queryScope": "COLLECTION",
+            "fields": [
+                {
+                    "fieldPath": "siteId",
+                    "order": "ASCENDING"
+                },
+                {
+                    "fieldPath": "date",
+                    "order": "DESCENDING"
+                }
+            ]
+        },
         {
             "collectionGroup": "notifications",
             "queryScope": "COLLECTION",
```

#### `UDF-AUD-464` — `INVITES_SET_EXPIRY` is enforced in `firestore.rules:591, 598` but omitted from `FIRESTORE_RULES_PERMS`, making it permanently `false` for non-SuperAdmins.

- **Severity:** **HIGH**
- **Category:** Rules / Claims Mismatch
- **Target File(s):** `firestore.rules`, `functions/index.js`
- **Exact Lines (`udf23`):** `firestore.rules:591, 598`; `functions/index.js:4201-4222`
- **Root Cause & Line Trace:** A cross-check of every `hasPermission('...')` call in `firestore.rules` against `FIRESTORE_RULES_PERMS` (`functions/index.js:4201-4222`) shows that `INVITES_SET_EXPIRY` is checked in `referral_invites` `allow update` at `firestore.rules:591` and `L598`, but is missing from `FIRESTORE_RULES_PERMS` (`L4216` lists only `INVITES_CREATE`, `INVITES_MANAGE`, `INVITES_EDIT`, `INVITES_REACTIVATE`, `INVITES_DELETE`, `INVITES_VIEW_ALL`). Because `computeAndApplyUserClaims` strips any permission not in `FIRESTORE_RULES_PERMS`, staff with `INVITES_SET_EXPIRY` never receive it in their JWT claims.
- **Real-World Impact:** Non-SuperAdmin staff granted `INVITES_SET_EXPIRY` (without `INVITES_MANAGE` or `INVITES_EDIT`) receive `PERMISSION_DENIED` whenever they try to extend or update an invite link's expiry date.
- **Recommended Remediation (`diff`):**

```diff
--- a/functions/index.js
+++ b/functions/index.js
@@ -4213,7 +4213,7 @@ async function computeAndApplyUserClaims(uid, staffData, roleDocData) {
         'MANAGE_ROLES', 'MANAGE_STAFF',
         'VIEW_AUDIT_LOGS', 'BGV_VIEW', 'BGV_VIEW_DOSSIER', 'BGV_MANAGE', 'BGV_DISPATCH_VENDOR',
         'BGV_UPLOAD_CERTIFICATE', 'BGV_APPROVE_REJECT', 'BGV_VENDOR', 'BGV_CONFIGURE_FIELDS', 'BGV_VIEW_SCOPE_ALL',
-        'INVITES_CREATE', 'INVITES_MANAGE', 'INVITES_EDIT', 'INVITES_REACTIVATE', 'INVITES_DELETE',
+        'INVITES_CREATE', 'INVITES_MANAGE', 'INVITES_EDIT', 'INVITES_SET_EXPIRY', 'INVITES_REACTIVATE', 'INVITES_DELETE',
         'INVITES_VIEW_ALL', 'VACANCIES_MANAGE', 'VACANCIES_POST', 'DISCIPLINE_MANAGE', 'DISCIPLINE_CREATE',
         'DISCIPLINE_ISSUE', 'DISCIPLINE_DELETE', 'GAMIFICATION_MANAGE',
```

#### `UDF-AUD-465` — `recycle_bin` `allow update, delete` omits `canStaffViewSite` and fails to prevent mutating `itemType` to `STAFF`/`ROLE`/`USER`/`WORKFLOW`.

- **Severity:** **HIGH**
- **Category:** Security Vulnerability / Authorization & Privilege Escalation
- **Target File(s):** `firestore.rules`
- **Exact Lines (`udf23`):** `firestore.rules:674-683`
- **Root Cause & Line Trace:** In `udf23`, `recycle_bin` `allow read` (`L675-678`) was updated to enforce `canStaffViewSite(resource.data.get('siteId', ''))`, and `allow update, delete` (`L679-680`) expanded the blocked `itemType` regex to `(?i)(STAFF|ROLE|USER|WORKFLOW)`. However, `L679-680` still completely omits `canStaffViewSite(...)` (allowing cross-branch deletion/modification of another branch's bin items) AND checks only `resource.data.get('itemType', '')`, never validating `request.resource.data.get('itemType', '')` on `update`.
- **Real-World Impact:** A delegated HR user with `EMPLOYEES_TAB_RECYCLE_BIN` can delete or tamper with recycle-bin items belonging to other branches, or update an existing non-privileged bin doc's `itemType` to `STAFF`/`ROLE`/`USER`/`WORKFLOW`.
- **Recommended Remediation (`diff`):**

```diff
--- a/firestore.rules
+++ b/firestore.rules
@@ -676,8 +676,16 @@ service cloud.firestore {
         hasPermission('EMPLOYEES_TAB_RECYCLE_BIN') &&
         (hasPermission('EMPLOYEES_VIEW_SCOPE_ALL') || resource.data.get('siteId', '') == '' || canStaffViewSite(resource.data.get('siteId', '')))
       );
-      allow update, delete: if isSuperAdmin() ||
-        (hasPermission('EMPLOYEES_TAB_RECYCLE_BIN') && !resource.data.get('itemType', '').matches('(?i)(STAFF|ROLE|USER|WORKFLOW)'));
+      allow update: if isSuperAdmin() || (
+        hasPermission('EMPLOYEES_TAB_RECYCLE_BIN') &&
+        (hasPermission('EMPLOYEES_VIEW_SCOPE_ALL') || canStaffViewSite(resource.data.get('siteId', ''))) &&
+        !resource.data.get('itemType', '').matches('(?i)(STAFF|ROLE|USER|WORKFLOW)') &&
+        !request.resource.data.get('itemType', '').matches('(?i)(STAFF|ROLE|USER|WORKFLOW)')
+      );
+      allow delete: if isSuperAdmin() || (
+        hasPermission('EMPLOYEES_TAB_RECYCLE_BIN') &&
+        (hasPermission('EMPLOYEES_VIEW_SCOPE_ALL') || canStaffViewSite(resource.data.get('siteId', ''))) &&
+        !resource.data.get('itemType', '').matches('(?i)(STAFF|ROLE|USER|WORKFLOW)')
+      );
       // SEC-07: Non-superadmins cannot archive STAFF, ROLE, USER, or WORKFLOW documents to prevent Trojan privilege escalation
       allow create: if isSuperAdmin() || (isAdmin() && !request.resource.data.get('itemType', '').matches('(?i)(STAFF|ROLE|USER|WORKFLOW)'));
```

#### `UDF-AUD-466` — `processRequestReviewServer` allows forward level-jumping via unvalidated `REVERT` `targetLevel` and double leave-balance deduction on replayed `APPROVE`.

- **Severity:** **HIGH**
- **Category:** Workflow Bypass & Leave Balance Integrity Bug
- **Target File(s):** `functions/index.js`
- **Exact Lines (`udf23`):** `functions/index.js:5318-5325, 5397-5470`
- **Root Cause & Line Trace:** 1. While `UDF-AUD-423` removed `isTargetFinal` from `APPROVE`, the `REVERT` branch (`L5322-5325`) still assigns `newLevel = Number(targetLevel) || 1;` directly from untrusted `request.data.targetLevel` without clamping to `[1, currentLevel]`. Because `*_APPROVE` also grants `REVERT` (`L5237`), a Level 1 approver can pass `action: 'REVERT', targetLevel: maxLevels` to jump a request forward past intermediate levels. 2. Neither `APPROVE` (`L5397`) nor `REJECT` (`L5320`) checks whether `reqData.status` is already `'Approved'` or `'Rejected'`, so re-invoking `APPROVE` on an already-approved leave request executes `FieldValue.increment(-daysTaken)` (`L5443`) a second time.
- **Real-World Impact:** A Level 1 approver can skip Level 2+ approvals via `REVERT`, and duplicate clicks or retries on approved leave requests double-deduct employee leave balances.
- **Recommended Remediation (`diff`):**

```diff
--- a/functions/index.js
+++ b/functions/index.js
@@ -5318,10 +5318,22 @@ exports.processRequestReviewServer = secureOnCall(async (request) => {
     const sideEffects = [];
 
     if (normalizedAction === 'REJECT') {
+        if (reqData.status === 'Approved' || reqData.status === 'Rejected') {
+            throw new functions.https.HttpsError('failed-precondition', `Request is already ${reqData.status}. Revert before re-processing.`);
+        }
         newStatus = 'Rejected';
     } else if (normalizedAction === 'REVERT') {
         newStatus = 'Pending';
-        newLevel = Number(targetLevel) || 1;
+        const parsedTarget = Number.isInteger(Number(targetLevel)) ? Number(targetLevel) : 1;
+        const maxAllowedRevert = isSuperAdmin ? maxLevels : Math.min(currentLevel, maxLevels);
+        if (parsedTarget < 1 || parsedTarget > maxAllowedRevert) {
+            throw new functions.https.HttpsError(
+                'invalid-argument',
+                `targetLevel must be an integer between 1 and ${maxAllowedRevert}.`
+            );
+        }
+        newLevel = parsedTarget;
 
         // If reverting an already approved leave request, refund the deducted days!
@@ -5395,6 +5407,9 @@ exports.processRequestReviewServer = secureOnCall(async (request) => {
             });
         }
     } else if (normalizedAction === 'APPROVE') {
+        if (reqData.status === 'Approved' || reqData.status === 'Rejected') {
+            throw new functions.https.HttpsError('failed-precondition', `Request is already ${reqData.status}.`);
+        }
         if (!effectiveBypass && currentLevel < maxLevels) {
```

#### `UDF-AUD-467` — `rejoinEmployeeServer` `origSiteId` authorization is bypassed by passing `siteId: 'Unassigned'` (and nullified when `relieveEmployeeServer` wipes `currentSiteId`).

- **Severity:** **HIGH**
- **Category:** Security Vulnerability / Cross-Branch Authorization Bypass
- **Target File(s):** `functions/index.js`
- **Exact Lines (`udf23`):** `functions/index.js:6119, 6266-6280`
- **Root Cause & Line Trace:** In `udf23`, `rejoinEmployeeServer` added an `origSiteId` check at `L6277-6279`, but nested it inside `if (!isSuperAdmin && resolvedSiteId && resolvedSiteId !== 'Unassigned')` (`L6268`). Passing `siteId: 'Unassigned'` skips the entire block, bypassing both destination and source site checks. Furthermore, `relieveEmployeeServer` (`L6119`) wipes `currentSiteId: null` without storing `lastSiteId`, so relieved employees often have `origSiteId === ''`, allowing cross-branch poaching.
- **Real-World Impact:** A site-scoped branch manager can rejoin employees from another branch without authorization by supplying `siteId: 'Unassigned'` or targeting relieved employees whose `currentSiteId` was cleared.
- **Recommended Remediation (`diff`):**

```diff
--- a/functions/index.js
+++ b/functions/index.js
@@ -6116,6 +6116,7 @@ exports.relieveEmployeeServer = secureOnCall(async (request) => {
     const reliefUpdate = {
         status: 'Relieved',
         isActive: false,
+        lastSiteId: empData.currentSiteId || empData.siteId || null,
         currentSiteId: null,
         assignedSiteIds: [],
         activeAssignments: [],
@@ -6264,16 +6265,18 @@ exports.rejoinEmployeeServer = secureOnCall(async (request) => {
     const origData = origEmpSnap.data();
 
     const resolvedSiteId = siteId || origData.currentSiteId || 'Unassigned';
-    const origSiteId = origData.currentSiteId || origData.siteId || '';
-    if (!isSuperAdmin && resolvedSiteId && resolvedSiteId !== 'Unassigned') {
+    const origSiteId = origData.currentSiteId || origData.lastSiteId || origData.siteId || '';
+    if (!isSuperAdmin) {
         const hasGlobalScope = permissions.includes('EMPLOYEES_VIEW_SCOPE_ALL') ||
             permissions.includes('SUBMISSIONS_VIEW_SCOPE_ALL') ||
             permissions.includes('MANAGE_SITES') ||
             permissions.includes('MANAGE_ALL_SITES');
-        const sitesManaged = Array.isArray(token.sitesManaged) ? token.sitesManaged : [];
-        if (!hasGlobalScope && !sitesManaged.includes(resolvedSiteId)) {
+        const sitesManaged = Array.isArray(callerSites) ? callerSites : (Array.isArray(token.sitesManaged) ? token.sitesManaged : []);
+        if (!hasGlobalScope && (!resolvedSiteId || resolvedSiteId === 'Unassigned' || !sitesManaged.includes(resolvedSiteId))) {
             throw new functions.https.HttpsError('permission-denied', `You do not have management authority for site "${resolvedSiteId}".`);
         }
         if (!hasGlobalScope && origSiteId && origSiteId !== 'Unassigned' && !sitesManaged.includes(origSiteId)) {
             throw new functions.https.HttpsError('permission-denied', `You do not have management authority for the employee's original site "${origSiteId}".`);
         }
     }
```

#### `UDF-AUD-468` — Approval Drive sync still fails with `Record ${empId} not found` because `syncRecordToDriveAndSheetsCore` only checks doc IDs and is invoked before `employees/{submissionId}` is created.

- **Severity:** **HIGH**
- **Category:** Broken Feature / Incomplete `UDF-AUD-440` Fix
- **Target File(s):** `functions/index.js`, `src/services/employeeService.ts`, `src/services/driveService.ts`
- **Exact Lines (`udf23`):** `functions/index.js:6907-6920`; `src/services/employeeService.ts:1787-1795, 1805`; `src/services/driveService.ts:34, 46-50`
- **Root Cause & Line Trace:** Although `driveService.ts:34, 46` now strips ` - ${employeeName}` so `recordId` is `HYxxxxxx`, `syncRecordToDriveAndSheetsCore` (`functions/index.js:6909-6920`) still only checks `db.collection('employees').doc(recordId)` and `db.collection('onboarding_submissions').doc(recordId)` instead of calling `resolveEmployeeDocAdmin(db, recordId)`. Worse, `employeeService.ts:1787-1795` calls Drive sync with `empId` *before* `employees/{submissionId}` is even created at `L1805`, and `driveService.ts:48-50` silently swallows the resulting `not-found` error.
- **Real-World Impact:** Employee onboarding approval Drive folder syncs silently fail for every employee whose Firestore document ID is a submission UUID rather than `HYxxxxxx`.
- **Recommended Remediation (`diff`):**

```diff
--- a/functions/index.js
+++ b/functions/index.js
@@ -6906,15 +6906,20 @@
  */
 async function syncRecordToDriveAndSheetsCore(recordId, explicitType) {
     const db = admin.firestore();
-    let targetDocRef = db.collection('employees').doc(recordId);
-    let targetSnap = await targetDocRef.get();
+    let targetSnap = explicitType === 'submission' ? null : await resolveEmployeeDocAdmin(db, recordId);
+    let targetDocRef = targetSnap ? targetSnap.ref : null;
     let isEmployee = true;
 
-    if (!targetSnap.exists || explicitType === 'submission') {
+    if (!targetSnap || !targetSnap.exists || explicitType === 'submission') {
         targetDocRef = db.collection('onboarding_submissions').doc(recordId);
         targetSnap = await targetDocRef.get();
         isEmployee = false;
+        if (!targetSnap.exists) {
+            const subByEmpId = await db.collection('onboarding_submissions').where('employeeId', '==', recordId).limit(1).get();
+            if (!subByEmpId.empty) {
+                targetSnap = subByEmpId.docs[0];
+                targetDocRef = targetSnap.ref;
+            }
+        }
         if (!targetSnap.exists) {
             throw new Error(`Record ${recordId} not found in Employees or Submissions.`);
         }
```

#### `UDF-AUD-469` — `notifications` broadcast `allow update` omits `readBy is list` and `request.auth.uid` membership checks, allowing any registered user to spoof another user's UID in `readBy`.

- **Severity:** **HIGH**
- **Category:** Security Vulnerability / Incomplete `UDF-AUD-427` Fix
- **Target File(s):** `firestore.rules`
- **Exact Lines (`udf23`):** `firestore.rules:446-452`
- **Root Cause & Line Trace:** In `udf23`, `firestore.rules:446-452` added `hasOnly(['readBy'])`, `hasAll(resource.data.get('readBy', []))`, and `size() <= ... + 1` to stop users from clearing `readBy`. However, it still does not verify that `request.resource.data.readBy is list` or that `request.auth.uid in request.resource.data.readBy` (or that the single added entry equals `request.auth.uid`), so any registered user can append an arbitrary victim's UID to `readBy`.
- **Real-World Impact:** A logged-in user can mark role-broadcast notifications as read on behalf of other employees or administrators, suppressing critical broadcast alerts.
- **Recommended Remediation (`diff`):**

```diff
--- a/firestore.rules
+++ b/firestore.rules
@@ -447,8 +447,10 @@ service cloud.firestore {
           isRegisteredUser() &&
           resource.data.targetUserId in [('ROLE:' + getUserRoleId()), 'ROLE:employee', 'ROLE:role-security-guard'] &&
           request.resource.data.diff(resource.data).affectedKeys().hasOnly(['readBy']) &&
+          request.resource.data.readBy is list &&
           request.resource.data.readBy.hasAll(resource.data.get('readBy', [])) &&
-          request.resource.data.readBy.size() <= resource.data.get('readBy', []).size() + 1
+          request.resource.data.readBy.size() <= resource.data.get('readBy', []).size() + 1 &&
+          request.auth.uid in request.resource.data.readBy
         )
       ));
```

#### `UDF-AUD-470` — `bgv_records` `allow read` and `allow update` grant access to *any* `isAuthenticated()` user whose `token.name` or unverified `token.email` matches `vendorName`.

- **Severity:** **HIGH**
- **Category:** Security Vulnerability / Cross-Role Data Exposure
- **Target File(s):** `firestore.rules`
- **Exact Lines (`udf23`):** `firestore.rules:536-542, 556-562`
- **Root Cause & Line Trace:** Lines `536-542` (`allow read`) and `556-562` (`allow update`) include a broad `isAuthenticated()` fallback that matches `resource.data.get('vendorName', '') == request.auth.token.get('name', '')` or `token.get('email', '')` without requiring `hasPermission('BGV_VENDOR')` or `request.auth.token.email_verified == true`.
- **Real-World Impact:** Any non-vendor authenticated user (such as an employee or candidate whose Google display name matches a BGV vendor's name) can read and tamper with sensitive BGV records belonging to that vendor.
- **Recommended Remediation (`diff`):**

```diff
--- a/firestore.rules
+++ b/firestore.rules
@@ -533,13 +533,6 @@ service cloud.firestore {
                          resource.data.get('vendorName', '') == request.auth.token.get('name', '')
                        ))
                      )) ||
-                     (isAuthenticated() && (
-                       (resource.data.get('vendorId', '') != '' && resource.data.get('vendorId', '') == request.auth.uid) ||
-                       (resource.data.get('vendorName', '') != '' && (
-                         resource.data.get('vendorName', '') == request.auth.token.get('email', '') ||
-                         resource.data.get('vendorName', '') == request.auth.token.get('name', '')
-                       ))
-                     ));
+                     (hasPermission('BGV_VENDOR') && resource.data.get('vendorId', '') != '' && resource.data.get('vendorId', '') == request.auth.uid);
       allow create: if isSuperAdmin() || (
                        (hasPermission('BGV_MANAGE') || hasPermission('BGV_DISPATCH_VENDOR')) &&
                        (request.resource.data.get('siteId', '') == '' || hasPermission('BGV_VIEW_SCOPE_ALL') || hasPermission('EMPLOYEES_VIEW_SCOPE_ALL') || canStaffViewSite(request.resource.data.get('siteId', '')))
@@ -553,11 +546,11 @@ service cloud.firestore {
         (!request.resource.data.diff(resource.data).affectedKeys().hasAny(['status']) ||
          request.resource.data.status in ['UNDER_PROCESS', 'VENDOR_SUBMITTED', 'PENDING', 'under_process', 'in-progress', 'pending', 'vendor_submitted', 'Under Process', 'Vendor Submitted'])
       ) || (
-        isAuthenticated() && (
+        hasPermission('BGV_VENDOR') && (
           (resource.data.get('vendorId', '') != '' && resource.data.get('vendorId', '') == request.auth.uid) ||
-          (resource.data.get('vendorName', '') != '' && (
-            resource.data.get('vendorName', '') == request.auth.token.get('email', '') ||
+          (resource.data.get('vendorName', '') != '' && request.auth.token.get('email_verified', false) == true && (
+            resource.data.get('vendorName', '') == request.auth.token.get('email', '') ||
             resource.data.get('vendorName', '') == request.auth.token.get('name', '')
           ))
         ) &&
```

#### `UDF-AUD-471` — `BusinessSolutionsPage` passes `canonicalPath="/business"` to `<SEOHead>`, which requires `canonicalUrl: string`, breaking TypeScript compilation.

- **Severity:** **HIGH**
- **Category:** TypeScript Build Error / Prop Mismatch Regression
- **Target File(s):** `components/BusinessSolutionsPage.tsx`, `src/components/common/SEOHead.tsx`
- **Exact Lines (`udf23`):** `components/BusinessSolutionsPage.tsx:113-117`; `src/components/common/SEOHead.tsx:3-9`
- **Root Cause & Line Trace:** When `<SEOHead>` was rendered in `components/BusinessSolutionsPage.tsx:113-117` as part of the `UDF-AUD-114` fix, it passed `canonicalPath="/business"` (`L116`). However, `SEOHeadProps` (`src/components/common/SEOHead.tsx:3-9`) declares `canonicalUrl: string` (required) and does not accept `canonicalPath`.
- **Real-World Impact:** `tsc --noEmit` / strict TypeScript builds fail with `Property 'canonicalUrl' is missing` and `Object literal may only specify known properties ('canonicalPath')`, and at runtime `<link rel="canonical">` is set to `undefined`.
- **Recommended Remediation (`diff`):**

```diff
--- a/components/BusinessSolutionsPage.tsx
+++ b/components/BusinessSolutionsPage.tsx
@@ -113,7 +113,7 @@ export const BusinessSolutionsPage: React.FC = () => {
             <SEOHead
                 title="B2B Corporate Security Solutions | Unique Delta Force"
                 description="Enterprise corporate guarding, industrial facility management, armed escorts, and electronic surveillance."
-                canonicalPath="/business"
+                canonicalUrl="https://udfonline.in/business"
             />
             <PublicHeader />
```

#### `UDF-AUD-472` — `AdminWebsiteManager` `loadAttendanceRecords` falls through to an unscoped `attendance` query when a non-SuperAdmin has `allowedSiteIds = []`.

- **Severity:** **HIGH**
- **Category:** Broken Feature / Fail-Open Site-Scoping Regression
- **Target File(s):** `components/AdminWebsiteManager.tsx`
- **Exact Lines (`udf23`):** `components/AdminWebsiteManager.tsx:138-146`
- **Root Cause & Line Trace:** At `components/AdminWebsiteManager.tsx:140`, `const siteIds = (!isSuperAdmin && allowedSiteIds && allowedSiteIds.length > 0) ? allowedSiteIds.slice(0, 30) : null;` evaluates to `null` when a non-SuperAdmin has `allowedSiteIds = []` (zero assigned sites). Line `143` then executes the unscoped `query(collection(db, 'attendance'), orderBy('date', 'desc'), limit(200))`, which fails `firestore.rules:638` with `PERMISSION_DENIED` instead of failing closed.
- **Real-World Impact:** Non-SuperAdmin staff with zero assigned sites trigger Firestore `PERMISSION_DENIED` console errors on Attendance Log load instead of cleanly rendering an empty state.
- **Recommended Remediation (`diff`):**

```diff
--- a/components/AdminWebsiteManager.tsx
+++ b/components/AdminWebsiteManager.tsx
@@ -137,9 +137,13 @@ export const AdminWebsiteManager: React.FC<AdminWebsiteManagerProps> = ({
 
     const loadAttendanceRecords = async () => {
         try {
-            const siteIds = (!isSuperAdmin && allowedSiteIds && allowedSiteIds.length > 0) ? allowedSiteIds.slice(0, 30) : null;
-            const q = siteIds
-                ? query(collection(db, 'attendance'), where('siteId', 'in', siteIds), orderBy('date', 'desc'), limit(200))
+            if (!isSuperAdmin && Array.isArray(allowedSiteIds) && allowedSiteIds.length === 0) {
+                setAttendanceRecords([]);
+                return;
+            }
+            const siteIds = (!isSuperAdmin && Array.isArray(allowedSiteIds)) ? allowedSiteIds.slice(0, 30) : null;
+            const q = siteIds
+                ? query(collection(db, 'attendance'), where('siteId', 'in', siteIds), orderBy('date', 'desc'), limit(200))
                 : query(collection(db, 'attendance'), orderBy('date', 'desc'), limit(200));
             const snap = await getDocs(q);
```

#### `UDF-AUD-473` — `adminControlEmployeeAuth` (`unlink_google`) deletes `googleUid` from Firestore but omits `d.googleUid` from `prevUids` token revocation.

- **Severity:** **MEDIUM**
- **Category:** Security Vulnerability / Incomplete Session Revocation
- **Target File(s):** `functions/index.js`
- **Exact Lines (`udf23`):** `functions/index.js:1864-1880`
- **Root Cause & Line Trace:** In `udf23`, `adminControlEmployeeAuth` (`unlink_google`) added `googleUid: admin.firestore.FieldValue.delete()` at `L1871`. However, `L1866-1867` only adds `d.uid` and `d.linkedUid` to `prevUids` before revoking custom claims and refresh tokens (`L1876-1879`). If an employee's Google UID was stored in `googleUid` only, its active Firebase Auth session and custom claims remain valid until expiry.
- **Real-World Impact:** An unlinked Google account whose UID was stored in `googleUid` retains active custom claims and refresh tokens after admin unlinking.
- **Recommended Remediation (`diff`):**

```diff
--- a/functions/index.js
+++ b/functions/index.js
@@ -1863,8 +1863,8 @@ exports.adminControlEmployeeAuth = secureOnCall(async (request) => {
         }
         else if (action === 'unlink_google') {
             const prevUids = new Set();
-            if (!empSnap.empty) { const d = empSnap.docs[0].data(); if (d.uid) prevUids.add(d.uid); if (d.linkedUid && d.linkedUid !== 'none') prevUids.add(d.linkedUid); }
-            if (!subSnap.empty) { const d = subSnap.docs[0].data(); if (d.uid) prevUids.add(d.uid); if (d.linkedUid && d.linkedUid !== 'none') prevUids.add(d.linkedUid); }
+            if (!empSnap.empty) { const d = empSnap.docs[0].data(); if (d.uid) prevUids.add(d.uid); if (d.linkedUid && d.linkedUid !== 'none') prevUids.add(d.linkedUid); if (d.googleUid && d.googleUid !== 'none') prevUids.add(d.googleUid); }
+            if (!subSnap.empty) { const d = subSnap.docs[0].data(); if (d.uid) prevUids.add(d.uid); if (d.linkedUid && d.linkedUid !== 'none') prevUids.add(d.linkedUid); if (d.googleUid && d.googleUid !== 'none') prevUids.add(d.googleUid); }
             const updates = {
                 uid: admin.firestore.FieldValue.delete(),
```

#### `UDF-AUD-474` — `completeTrainingQuizServer` unconditionally deletes `user_engagement/{uid}` even when `user_engagement/{targetDocId}` already exists, destroying UID-keyed points.

- **Severity:** **MEDIUM**
- **Category:** Data Loss Bug / Incomplete `UDF-AUD-450` Fix
- **Target File(s):** `functions/index.js`
- **Exact Lines (`udf23`):** `functions/index.js:6722-6731`
- **Root Cause & Line Trace:** At `functions/index.js:6725-6730`, `if (uidEngSnap.exists) { if (!engSnap.exists) { migratedPoints = Number(uidEngSnap.data().points || 0); } tx.delete(uidEngSnap.ref); }`. When an employee has both `user_engagement/{targetDocId}` and a legacy `user_engagement/{uid}` doc with accumulated points, `!engSnap.exists` is `false` (so `migratedPoints` stays `0`), yet `tx.delete(uidEngSnap.ref)` still executes.
- **Real-World Impact:** Employees with dual `user_engagement` documents permanently lose all points stored on their UID-keyed engagement document upon completing a daily quiz.
- **Recommended Remediation (`diff`):**

```diff
--- a/functions/index.js
+++ b/functions/index.js
@@ -6723,9 +6723,7 @@ exports.completeTrainingQuizServer = secureOnCall(async (request) => {
         if (targetDocId !== uid) {
             const uidEngSnap = await tx.get(db.collection('user_engagement').doc(uid));
             if (uidEngSnap.exists) {
-                if (!engSnap.exists) {
-                    migratedPoints = Number(uidEngSnap.data().points || 0);
-                }
+                migratedPoints = Number(uidEngSnap.data().points || 0);
                 tx.delete(uidEngSnap.ref);
             }
         }
```

#### `UDF-AUD-475` — `appendSubmissionToSheetsServer` constructs a 47-column row (`A:AU`) but appends to `range: 'Sheet1!A:Z'` (26 columns).

- **Severity:** **MEDIUM**
- **Category:** Data Integrity / Google Sheets Range Mismatch
- **Target File(s):** `functions/index.js`
- **Exact Lines (`udf23`):** `functions/index.js:7186-7243`
- **Root Cause & Line Trace:** Lines `7186-7234` assemble `row` with 47 entries (timestamp, email, 36 text fields, 8 file links, and `driveFolderUrl`, spanning columns `A` through `AU`). Line `7238` passes `range: 'Sheet1!A:Z'` (only 26 columns) to `sheets.spreadsheets.values.append`, which can misalign Google Sheets' table-boundary detection when existing rows use columns `AA:AU`.
- **Real-World Impact:** Appended onboarding records can shift or misalign columns past column `Z` in the master Google Sheet.
- **Recommended Remediation (`diff`):**

```diff
--- a/functions/index.js
+++ b/functions/index.js
@@ -7235,7 +7235,7 @@ async function appendSubmissionToSheetsServer(recordData, driveFolderUrl, resol
 
             await sheets.spreadsheets.values.append({
                 spreadsheetId,
-                range: 'Sheet1!A:Z',
+                range: 'Sheet1!A:AU',
                 valueInputOption: 'RAW', // UDF-AUD-85: Use RAW to eliminate formula injection
                 requestBody: {
                     values: [row]
```

#### `UDF-AUD-476` — Admin deep-link redirects (`/admin/login?redirect=...`) lose their `?redirect=` parameter on `admin.udfonline.in` due to `<Navigate to="/" replace />`.

- **Severity:** **MEDIUM**
- **Category:** UX / Deep-Link Query Loss Regression
- **Target File(s):** `src/components/guards/AuthGuard.tsx`, `src/routes/AppRoutes.tsx`
- **Exact Lines (`udf23`):** `src/components/guards/AuthGuard.tsx:30-35`; `src/routes/AppRoutes.tsx:187`
- **Root Cause & Line Trace:** In `AuthGuard.tsx:30-35`, unauthenticated visits to `/admin/*` redirect to `/admin/login?redirect=<encodedPath>`. On `admin.udfonline.in` (`appTarget === 'admin'`), `AppRoutes.tsx:187` defines `<Route path="/admin/login" element={<Navigate to="/" replace />} />`, which discards `window.location.search` (`?redirect=...`).
- **Real-World Impact:** Administrators clicking deep links (e.g., from email notifications) on `admin.udfonline.in` while logged out are dropped onto `/dashboard` after login instead of their intended target view.
- **Recommended Remediation (`diff`):**

```diff
--- a/src/routes/AppRoutes.tsx
+++ b/src/routes/AppRoutes.tsx
@@ -184,7 +184,7 @@ export const AppRoutes: React.FC<AppRoutesProps> = (props) => {
                             renderAdminLogin()
                         )
                     } />
-                    <Route path="/admin/login" element={<Navigate to="/" replace />} />
+                    <Route path="/admin/login" element={<Navigate to={`/${window.location.search}`} replace />} />
                     <Route path="/admin/dashboard" element={<Navigate to="/dashboard" replace />} />
                     <Route path="/admin/*" element={
```

#### `UDF-AUD-477` — `AdminCorrectionRequestsPage` fails open when a correction request lacks `siteId` and `currentSiteId`, exposing unscoped requests to all site-restricted staff.

- **Severity:** **MEDIUM**
- **Category:** Authorization / Fail-Open Site-Scoping Filter
- **Target File(s):** `components/AdminCorrectionRequestsPage.tsx`
- **Exact Lines (`udf23`):** `components/AdminCorrectionRequestsPage.tsx:155-159`
- **Root Cause & Line Trace:** At `components/AdminCorrectionRequestsPage.tsx:157-158`: `const reqSiteId = (req as any).siteId || (req as any).currentSiteId; if (reqSiteId && !allowedSiteIds.includes(reqSiteId)) return false;`. When `reqSiteId` is empty/undefined, the guard evaluates to `false` and lets the record pass through to every site-restricted staff member.
- **Real-World Impact:** Correction requests missing `siteId`/`currentSiteId` (e.g., legacy or pre-assignment submissions) are visible to branch staff across all sites.
- **Recommended Remediation (`diff`):**

```diff
--- a/components/AdminCorrectionRequestsPage.tsx
+++ b/components/AdminCorrectionRequestsPage.tsx
@@ -155,7 +155,7 @@ export const AdminCorrectionRequestsPage: React.FC<AdminCorrectionRequestsPagePr
       if (!hasGlobalScope) {
         if (!allowedSiteIds || allowedSiteIds.length === 0) return false;
         const reqSiteId = (req as any).siteId || (req as any).currentSiteId;
-        if (reqSiteId && !allowedSiteIds.includes(reqSiteId)) return false;
+        if (!reqSiteId || !allowedSiteIds.includes(reqSiteId)) return false;
       }
```

#### `UDF-AUD-478` — Two sidebar-vs-route permission mismatches in `AdminPortalPage` (`EMPLOYEES_MANAGE`, `SITES_EDIT_INFO`), plus inactive sub-units rendered unfiltered in `AdminSiteManagementPage` Hierarchy View.

- **Severity:** **MEDIUM**
- **Category:** UI Authorization Mismatch & Inactive Sub-Unit Leak
- **Target File(s):** `components/AdminPortalPage.tsx`, `components/AdminSiteManagementPage.tsx`
- **Exact Lines (`udf23`):** `components/AdminPortalPage.tsx:506, 787`; `components/AdminSiteManagementPage.tsx:775-788`
- **Root Cause & Line Trace:** 1. `AdminPortalPage.tsx:506` guards `ADMIN_PORTAL_MASTER_EMPLOYEE_LIST` with `hasPermission(Permission.EMPLOYEES_VIEW)` only, locking out roles holding `EMPLOYEES_MANAGE` (or vice versa vs. sidebar). 2. `AdminPortalPage.tsx:787` guards `ADMIN_PORTAL_SITE_MANAGEMENT` with `canSeeModule(Permission.SITES_MANAGE, Permission.SITES_VIEW)` while omitting `Permission.SITES_EDIT_INFO` (which `firestore.rules:160` grants for site edits). 3. `AdminSiteManagementPage.tsx:778` renders all `site.subUnits` in Hierarchy View without filtering out inactive/deleted sub-units.
- **Real-World Impact:** Delegated staff holding `SITES_EDIT_INFO` or `EMPLOYEES_MANAGE` hit an Access Denied screen on routes they are permitted to manage, and archived sub-units clutter the active Hierarchy View.
- **Recommended Remediation (`diff`):**

```diff
--- a/components/AdminPortalPage.tsx
+++ b/components/AdminPortalPage.tsx
@@ -503,7 +503,7 @@ export const AdminPortalPage: React.FC<AdminPortalPageProps> = ({
       case AppView.ADMIN_PORTAL_PROFILE:
         return <AdminStaffProfilePage authUser={authUser} sites={sites} roles={roles} staffUsers={staffUsers} />;
       case AppView.ADMIN_PORTAL_MASTER_EMPLOYEE_LIST:
-        if (!hasPermission(Permission.EMPLOYEES_VIEW)) return accessDenied;
+        if (!canSeeModule(Permission.EMPLOYEES_VIEW, Permission.EMPLOYEES_MANAGE)) return accessDenied;
         return <AdminMasterEmployeeListPage
           onDelete={onDeleteSubmission}
@@ -784,7 +784,7 @@ export const AdminPortalPage: React.FC<AdminPortalPageProps> = ({
         );
 
       case AppView.ADMIN_PORTAL_SITE_MANAGEMENT:
-        if (!canSeeModule(Permission.SITES_MANAGE, Permission.SITES_VIEW)) return accessDenied;
+        if (!canSeeModule(Permission.SITES_MANAGE, Permission.SITES_VIEW, Permission.SITES_EDIT_INFO)) return accessDenied;
         return <AdminSiteManagementPage
           sites={sites}
--- a/components/AdminSiteManagementPage.tsx
+++ b/components/AdminSiteManagementPage.tsx
@@ -775,7 +775,7 @@ export const AdminSiteManagementPage: React.FC<AdminSiteManagementPageProps> = (
                             {(!site.subUnits || site.subUnits.length === 0) ? (
                               <span className="text-xs text-gray-300 italic">No sub-units defined</span>
                             ) : (
-                              site.subUnits.map(unit => (
+                              site.subUnits.filter(unit => unit.status !== 'Inactive' && !(unit as any).isDeleted).map(unit => (
                                 <span
                                   key={unit.id}
```

## 6. Newly Verified Fixes in `udf23` from Prior Backlog (`UDF-AUD-01` – `UDF-AUD-420`, 25 Items Closed)

| ID | Severity | `udf21` → `udf23` | Exact File(s) & Lines (`udf23`) | Fix Evidence |
| :--- | :--- | :--- | :--- | :--- |
| `UDF-AUD-14` | **MEDIUM** | PARTIALLY FIXED → **FIXED** | components/AdminReviewSubmissionsPage.tsx:630-668, 860, 864 | All biodata fields, Reg. No., and `photoUrl` (`esc(photoUrl)`) are now HTML-escaped. |
| `UDF-AUD-29` | **HIGH** | PARTIALLY FIXED → **FIXED** | functions/index.js:5217-5220, 5292-5302, 5397-5419 | `isTargetFinal` using untrusted `request.data.targetLevel >= maxLevels` was completely removed from `APPROVE`; only SuperAdmins can bypass. |
| `UDF-AUD-34` | **CRITICAL** | UNFIXED → **FIXED** | components/EmployeeDashboardPage.tsx:221; components/employee/EmployeeAccountUpdatePage.tsx:23, 34-36 | EmployeeDashboardPage now passes `formSections` and EmployeeAccountUpdatePage falls back to `formSections` when `originalFormSections` is absent. |
| `UDF-AUD-35` | **HIGH** | PARTIALLY FIXED → **FIXED** | App.tsx:2362-2364; components/AdminPortalPage.tsx:511-512, 662 | `<AdminMasterEmployeeListPage>` now receives both `onUpdateId={onUpdateSubmissionId}` and `onSyncDrive`, matching `<AdminReviewSubmissionsPage>`. |
| `UDF-AUD-38` | **HIGH** | UNFIXED → **FIXED** | src/services/employeeService.ts:2489-2509, 2573-2593 | Both `softDeleteSubmission` and `softDeleteEmployee` now dynamically import and invoke `moveToRecycleBin(...)`. |
| `UDF-AUD-40` | **MEDIUM** | PARTIALLY FIXED → **FIXED** | functions/index.js:6624-6625, 6683-6695; components/BlogDashboardPage.tsx:65-75, 136-143 | `completeTrainingQuizServer` now handles `questionId === 'default'` with `rulesData.dailyQuiz.correctAnswer` fallback, matching `BlogDashboardPage`. |
| `UDF-AUD-43` | **MEDIUM** | PARTIALLY FIXED → **FIXED** | components/AdminMasterEmployeeListPage.tsx:436-440 | `loadPage` now guards `if (isLoading && direction !== 'initial')` and tracks `currentRequestId` to prevent dropped tab/filter requests. |
| `UDF-AUD-46` | **CRITICAL** | PARTIALLY FIXED → **FIXED** | components/AdminAuditLogPage.tsx:1-174; src/services/auditService.ts:1-114; firestore.rules:464 | Hidden privilege mode removed from AdminAuditLogPage, `_deleteAuditLog`/`_updateAuditLogDetails` removed from auditService.ts, and firestore.rules:464 enforces immutability. |
| `UDF-AUD-60` | **MEDIUM** | PARTIALLY FIXED → **FIXED** | components/employee/SecuritySettingsModal.tsx:215-233 | Link Google section is now hidden when `isForcedMode` is true. |
| `UDF-AUD-67` | **MEDIUM** | PARTIALLY FIXED → **FIXED** | App.tsx:2277-2287; components/AdminReviewSubmissionsPage.tsx:2256; components/AdminDashboardPage.tsx:37-43 | All three sites now check `userRole?.isDisabled` and `permissionOverrides`. |
| `UDF-AUD-74` | **HIGH** | PARTIALLY FIXED → **FIXED** | components/employee/DataCorrectionPage.tsx:402-408, 738-749 | `validateSingleField` now explicitly handles `value instanceof File` (`isEmpty = value.size === 0`), resolving the mandatory file upload regression. |
| `UDF-AUD-78` | **MEDIUM** | PARTIALLY FIXED → **FIXED** | src/services/bgvService.ts:27-35; components/AdminBgvManagementPage.tsx:88, 135-143 | `subscribeToBgvRecords` now orders by `createdAt desc` with `limit(500)` on both global and site-scoped queries, and `userRole?.isDisabled` is enforced. |
| `UDF-AUD-81` | **HIGH** | PARTIALLY FIXED → **FIXED** | components/EmployeeFormPage.tsx:366-386, 1134-1146 | Google Sign-In reset (`cleanPrefills`) now preserves `?siteId=`/`?site=` and `?role=`/`?designation=` URL parameters into both UUIDs and canonical keys. |
| `UDF-AUD-91` | **HIGH** | PARTIALLY FIXED → **FIXED** | components/AdminDisciplinaryPage.tsx:122-125 | `AdminDisciplinaryPage` now fails closed when `allowedSiteIds` is empty or `action.siteId` is missing. |
| `UDF-AUD-125` | **HIGH** | PARTIALLY FIXED → **FIXED** | components/AdminMasterEmployeeListPage.tsx:1809, 2238 | Deployment Assignment and Rejoin modals now filter sites with fail-closed `effectiveAllowedSiteIds` checks. |
| `UDF-AUD-135` | **CRITICAL** | PARTIALLY FIXED → **FIXED** | components/AdminBgvManagementPage.tsx:245-255, 814-825 | Table avatars at L814 now gate rendering on `!isFieldHiddenForRole("photo")` alongside fail-closed site/vendor checks. |
| `UDF-AUD-139` | **MEDIUM** | PARTIALLY FIXED → **FIXED** | components/AdminDashboardPage.tsx:37-43, 59-71 | `hasPermission` now checks `userRole?.isDisabled === true` and `authUser?.permissionOverrides`. |
| `UDF-AUD-198` | **MEDIUM** | PARTIALLY FIXED → **FIXED** | GOOGLE_APPS_SCRIPT_v7.2.js:162-166 | `restore_employee` now routes active employee folders (`/^HY\d+/i` or `targetFolder === FOLDERS.ACTIVE`) to `FOLDERS.ACTIVE`. |
| `UDF-AUD-199` | **MEDIUM** | UNFIXED → **FIXED** | GOOGLE_APPS_SCRIPT_v7.2.js:346-348 | Checkbox responses now wrap non-array values via `Array.isArray(field.value) ? field.value : [field.value]`. |
| `UDF-AUD-254` | **HIGH** | PARTIALLY FIXED → **FIXED** | firestore.rules:529-566; components/AdminBgvManagementPage.tsx:252-270 | Removed standalone `\|\| hasPermission('BGV_VENDOR')` bypass from `bgv_records` `allow update`, locked `vendorId`/`vendorName`/`employeeDocId`/`siteId`, and hardened UI vendor matching. |
| `UDF-AUD-286` | **MEDIUM** | UNFIXED → **FIXED** | components/AdminAuditLogPage.tsx:1-174; src/services/auditService.ts:1-114; firestore.rules:464 | Hidden audit log delete/edit mode completely removed from client UI and service; Firestore rules remain immutable. |
| `UDF-AUD-321` | **HIGH** | PARTIALLY FIXED → **FIXED** | functions/index.js:78-91 | `hashCandidatePasswordServer` now checks `token.firebase?.sign_in_provider === 'anonymous'`, blocking anonymous callers. |
| `UDF-AUD-322` | **HIGH** | PARTIALLY FIXED → **FIXED** | functions/index.js:98-105 | `checkGlobalUniqueness` now checks `token.firebase?.sign_in_provider === 'anonymous'`, blocking anonymous email/UID enumeration. |
| `UDF-AUD-325` | **CRITICAL** | PARTIALLY FIXED → **FIXED** | functions/index.js:1591-1631 | `setupEmployeePassword` now validates `!verifiedEmployeeId` callers and strictly filters cross-collection updates by `callerUid` or `verifiedEmployeeId`, blocking victim ID overwrites. |
| `UDF-AUD-338` | **HIGH** | UNFIXED → **FIXED** | functions/index.js:6554-6572, 6589-6595 | `logClientAuditEvent` now checks `isDisabled` (token + Firestore), excludes `role-bgv-vendor`, and caps `details` to 2,000 chars. |
