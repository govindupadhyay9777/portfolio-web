# MediKiosk — educational prototype

Open index.html through a local HTTP server or the hosted /medikiosk/ path. No server or paid service is required. Uses HTML, CSS and JavaScript; all sample records are in localStorage for this browser. No real patient data, files, passwords or ABHA numbers should be entered. Reset demo records in the sidebar.

## Learning guide

1. **Registration**: register() handles new vs returning patients; returning uses fictional fixtures and conditionally adds history fields. abhaValid() uses an anchored regular expression for 14 ASCII digits. Empty is allowed; validation is not ABDM identity verification.
2. **Routing**: classify(flags, dept) is a deterministic decision table: any selected sample flag → U; otherwise AYUSH → Y; otherwise C. O(1) for a precomputed flag count, O(k) to gather k selected flags. No clinical safety claim. Urgent cases show a prompt for immediate human assessment in a real setting.
3. **Booking**: makeCode() uses crypto.randomUUID, checks local records for duplicate IDs and retries. O(n) per attempt, with n existing bookings. Production requires a database unique constraint and transactions.
4. **State**: draft tracks a check-in in memory; db stores completed fictional records and audit events. persist() handles browser storage errors. Production needs a database, proper retention and deletion policies.
5. **OCR**: sample text simulation only. Real OCR requires preprocessing, an OCR engine and human verification. Never infer medical meaning from extracted text.
6. **PDF**: downloadPdf() creates a small ASCII PDF using objects and byte offsets. Escapes PDF syntax and uses a signature placeholder, not a legal digital signature.
7. **Roles**: login() simulates sample staff and doctor accounts (demo123); canReview() filters records by assigned doctor or doc-admin. These checks run in the browser and can be bypassed. Production must enforce access server-side with hashed passwords, sessions, authorization and audit protections.
8. **Queue**: dashboard() filters the records and sorts U before other lanes, then oldest first. Sorting O(n log n); filtering O(n). Doctor decision moves Pending review to Approved or Not approved; these are workflow labels, not diagnoses.

## Try it

- Invalid synthetic ABHA 123 must fail; 14 zeros passes format only.
- New patient: General OPD without flags → C; AYUSH without flags → Y; any sample urgency flag → U.
- Returning patient shows history; AYUSH fields appear only for AYUSH.
- Download the PDF; verify the booking code, disclaimer and signature placeholder.
- Staff-01 logs a new check-in; doc-clinical only sees C; doc-ayush only sees Y; doc-urgent only sees U; doc-admin sees all and the audit history.
- Refresh and confirm sample data persists in this browser; reset removes it.

## Production gaps

Real FastAPI/PostgreSQL backend, secure authentication and authorization, image OCR, actual appointment availability, verified signatures, ABHA integration, protected medical record storage, clinical validation, security/privacy review and accessibility/language testing. This is not suitable for hospital use. No actual patient information should be processed. Design inspired by [Unslop by Damir Sokolovsky](https://github.com/heydamir/unslop) (CC BY 4.0).

## Symptom text screening (v2)

The health registration form now accepts fictional free-text descriptions and optional symptom or known-condition checkboxes. analyzeSymptoms() normalizes Unicode and case, searches a dictionary of terms and alias regular expressions, and checks urgent wording before routing. Recognized terms are only mentions, never confirmed diseases. Common empty/test/keyboard inputs are rejected; unfamiliar text requires clarification or explicit manual review. The urgent phrase matcher is deliberately conservative and cannot reliably interpret negation, context, all languages or misspellings. Lack of a flag is not evidence of safety. The browser-only engine cannot authenticate patient reports or replace a clinician. Complexity is approximately O(m × n) for m dictionary patterns and input length n, with bounded input. Unit checks exercised ten cases, including fever/cough, Roman Hindi aliases, empty selections, noise, urgent wording and unrecognized text. Browser interaction testing is still needed.
