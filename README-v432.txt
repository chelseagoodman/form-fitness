FORM v432 — invite-only accounts, account-scoped passkeys, and private cloud sync

This is the complete test patch to place over the already extracted v431 files.

Included files:
- functions/_middleware.js — account sessions, invite endpoints, D1 sync and passkey verification.
- form-account-storage-v431.js — local account separation and cloud sync; keeps photo/scan image fields local.
- form-account-admin-v431.js and form-invite-v431.js — invite and access management pages.
- form-passkey-login-v432.js — passkey sign-in for the individual account.

Before pushing, confirm these Cloudflare Pages Production bindings/secrets:
- FORM_APP_DB -> form-test-app-db (D1)
- FORM_AUTH_SESSIONS (existing KV)
- FORM_PASSKEY_DB (existing passkey rate-limit D1 binding)
- FORM_AI and FORM_AI_SERVICE_SECRET (existing AI service binding/secret)
- FORM_OWNER_SETUP_SECRET (the secret you just added)

The account migration must already be applied to form-test-app-db. Do not run it against another database.

Deploy/test flow:
1. Unzip this archive into /workspaces/form-fitness, replacing the matching files.
2. Review `git status --short`, then stage the middleware and the three v431 client files plus the v432 passkey login file. Do not stage ZIP archives or secrets.
3. Commit and push to form-v22-ai-test. The existing shared-password sessions will no longer sign in; use the individual account setup/login instead.
4. After the deployment reports success, visit https://form-ai-v22-test.pages.dev/form-setup once. Create the owner email/password. Setup becomes unavailable after the owner exists.
5. Open FORM > Settings and register a passkey to the owner account. You can use the email/password sign-in if you have to sign in on another device before registering its passkey.
6. Open `/account` to create a one-time invite link. Send the link privately to the intended tester; it expires after seven days and can be used once. The invited person must use the invited email address and create a password. They can then register their own passkey in Settings.
7. On a device with old local FORM data, accept the import prompt only if that old data belongs to the account being signed in. The local old copy is preserved. That old data will not be offered to another account on the same browser after an import is accepted.

Cloud behavior:
- The server reads the account ID from the authenticated session; API requests cannot select another account's row.
- LocalStorage is namespaced by account ID. Data syncs after local saves and uses a revision check to avoid silently overwriting a newer device backup.
- Photos and scan images are excluded from the D1 JSON backup and stay local to each device.
- Owner can see account emails/status and suspend, reactivate, or delete member accounts. Deleting a member cascades to that member's cloud data. The owner cannot read member health, food, or workout records through the account-management page.

Limitations for this test stage:
- Invite links are copied and sent manually; there is no email delivery or email verification. Anyone holding the one-time link can accept it for the invited email, so send it privately.
- There is no self-service password reset. A member who loses both their password and passkey must ask the owner to delete the account and issue a new invite; this removes that account's cloud data.
- This is not the public launch. Keep it on the test Pages project while account isolation, invite acceptance, passkey login, suspension, import and sync are checked.
- No Cloudflare deployment is performed by this archive.
