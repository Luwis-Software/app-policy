# WorkProof — Privacy Policy

**Last updated / Effective date:** 2026-07-11
**Applies to:** the WorkProof mobile application for Android and iOS ("the App").

> **Developer:** DungVu ("we", "us", "our"). **Contact:** dzungvuwk@gmail.com.
> **Still to do before publishing:** host this policy at a public URL and add that URL to both store listings (see the checklist at the end).

---

## Summary (the short version)

WorkProof is an **offline-first** field-work camera. It runs entirely on your device.

- **No account, no sign-in, no WorkProof servers.** We do not have a backend, and your content is never sent to us.
- **No analytics, no advertising, no tracking, no third-party data-collection SDKs.**
- Your photos, projects, notes, and locations are **stored only on your device.**
- Data leaves your device **only when you choose to share or export it**, or when your phone's **operating-system location service** looks up a street address for a photo (explained below).

---

## 1. Who we are

DungVu is the developer of WorkProof. If you have any questions about this policy or your data, contact us at **dzungvuwk@gmail.com**.

## 2. What the App does

WorkProof lets field workers capture "work-proof" photos that are watermarked with the date and time, the project name, GPS coordinates, an optional street address, and an optional note; organize those photos by project; export PDF reports; and share them. All of this happens locally on the device.

## 3. What information the App handles, and where it is stored

The App creates and stores the following **on your device only** (in the App's private storage and local database):

| Data | Why | Where it's stored |
|---|---|---|
| **Photos** you capture | The core proof-of-work record | On device (App storage) |
| **Location** — GPS coordinates, and a best-effort street **address** | Stamped into the photo watermark as location proof | On device |
| **Project details** — project name, client name, location name, description | Organizing your work | On device (local database) |
| **Notes** you add to photos | Context for each photo | On device |
| **Timestamps** | Proof of when a photo was taken | On device |
| **App settings** — language, theme, watermark options | Your preferences | On device |

We do **not** collect names, email addresses, phone numbers, contacts, identifiers, usage analytics, or any account information — the App has no account system.

## 4. Permissions the App requests, and why

- **Camera** — to take the work-proof photos. Photos are saved only on your device.
- **Location** (precise / approximate) — to add GPS coordinates and an optional address to the photo watermark. Location is captured only around the moment of capture, is best-effort, and never blocks you from taking a photo. You can turn location off in the App's Settings or in your device settings at any time.
- **Add to Photos / Photo Library** (iOS) — only used if you choose to save an exported image or report to your photo library.

The App does **not** request Internet permission on Android and contains no code to upload your content to any server operated by us.

## 5. Location and address look-up (important detail)

When location is enabled, the App asks your **operating system's location service** for your position:

- On **Android**, device location is provided by **Google Play Services** location.
- On **iOS**, device location is provided by **Apple's Core Location**.

To convert GPS coordinates into a human-readable **street address** for the watermark, the App uses your operating system's built-in **geocoding service** (Apple on iOS, Google on Android). This means your coordinates are handled by that platform provider to return an address. This look-up is **best-effort** — it is skipped when it fails or when you are offline, and the GPS coordinates remain the source of truth. You can avoid it entirely by disabling location (or the address option) in Settings.

These platform services are governed by the providers' own privacy policies:
- Apple: https://www.apple.com/legal/privacy/
- Google: https://policies.google.com/privacy

We receive none of this data.

## 6. Sharing and exporting

Nothing is shared automatically. When you tap **Share** or **Export PDF**, your device's standard share sheet lets **you** choose where the photo or report goes (email, messaging, cloud storage, etc.). Once you send content to another app or service, that content is handled under that app's or service's terms and privacy policy. We are not a party to those transfers and have no visibility into them.

## 7. Third parties

WorkProof includes **no** advertising networks, **no** analytics, **no** crash-reporting, and **no** social-media SDKs. The only third-party components are:

- **Google Play Services (location)** — provides device location on Android.
- **Operating-system geocoding** (Apple / Google) — resolves coordinates to an address, as described in Section 5.
- **Your device's share sheet** — only when you initiate a share/export.

## 8. Data retention and deletion

Because your data lives only on your device, **you** control it completely:

- Delete an individual photo or an entire project from within the App at any time (this removes the local record and files).
- **Uninstalling the App removes all of its data** from your device.

We hold no copies and therefore cannot retain, restore, or delete your data on your behalf.

## 9. Data security

Your content is stored in the App's private, sandboxed storage, protected by your operating system and your device's own security (lock screen, disk encryption). Because we never receive your data, there is no server-side database to breach. You are responsible for the physical security and access controls of your device.

## 10. Children

WorkProof is a professional tool intended for use by adults in a work context. It is **not directed to children** and does not knowingly collect data from children. `[Confirm the minimum age you will declare — commonly 16+ or 18+.]`

## 11. Your rights

Depending on where you live, you may have rights to access, correct, or delete your personal data (for example under the GDPR or similar laws). Because WorkProof stores all such data **only on your device and transmits none to us**, you can exercise these rights directly: view, edit, or delete your content in the App, or uninstall the App to erase everything. If you have questions, contact us at dzungvuwk@gmail.com.

## 12. International users

The App processes data locally on your device wherever you are. Address look-ups (Section 5) are performed by Apple/Google and may be processed on their infrastructure in other countries under their privacy policies.

## 13. Changes to this policy

We may update this policy as the App evolves. We will change the "Last updated" date above and, for material changes, provide notice through the App or the store listing. Continued use of the App after an update means you accept the revised policy.

## 14. Contact

DungVu
Email: dzungvuwk@gmail.com
`[Optional: postal address / country of the publisher — required by some jurisdictions and by Apple for certain developer types.]`

---

### Before you publish — fill these in
- [x] Developer / publisher name: **DungVu**
- [x] Contact email: **dzungvuwk@gmail.com**
- [ ] Host this file at a **public URL** and paste that URL into both store listings
- [ ] Confirm the **minimum age** you declare (Section 10)
- [ ] Optional: add a **governing-law / jurisdiction** clause and postal address if your legal counsel advises it

> **Disclaimer:** This document is a good-faith template written to match WorkProof's actual, verified data behavior. It is **not legal advice.** Have it reviewed by qualified counsel and re-verify it against the exact build you submit, especially if you add any SDK, analytics, backend, or account feature later.
