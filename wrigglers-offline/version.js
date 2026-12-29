// The only version source in the whole repo.
// Gradle (versionName and versionCode), the menu and the service worker all read this file.
// On each release bump both values and make the git tag exactly v<APP_VERSION>.
self.APP_VERSION = '1.18.0';
self.APP_VERSION_CODE = 88;
// Release day of APP_VERSION, shown as "3 days ago" in the Android app (#659).
// Not stamped at build time: F-Droid must rebuild the same bytes. Bump with the version.
self.APP_RELEASED = '2026-12-28';
