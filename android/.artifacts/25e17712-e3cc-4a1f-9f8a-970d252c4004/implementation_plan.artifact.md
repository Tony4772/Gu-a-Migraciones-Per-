# Fix 'other' has different root Gradle Error

The error `java.lang.IllegalArgumentException: 'other' has different root` is a known path-resolution issue in the Android Gradle Plugin (AGP), particularly in version 8.7+ on Windows. It occurs when the plugin attempts to calculate a relative path between directories on different drive roots (e.g., project on `D:` and temporary files or SDK on `C:`) or when there are special characters/spaces in the project path.

The failing task, `produceReleaseBundleIdeListingFile`, generates a metadata JSON file used by Android Studio to locate the build output. This file is not strictly necessary for the build to succeed or for the App Bundle to be functional.

## Proposed Changes

### [app] Component

#### [MODIFY] [build.gradle](file:///D:/AndroidStudioProjects/Guía Migraciones Perú/android/app/build.gradle)
- Added a configuration block to disable all tasks that generate the IDE listing file (`produce...BundleIdeListingFile`). This bypasses the buggy path-resolution logic in AGP.

### [Project Root] Component

#### [MODIFY] [gradle.properties](file:///D:/AndroidStudioProjects/Guía Migraciones Perú/android/gradle.properties)
- Added `android.experimental.bundle.enableIdeListingFile=false` as an additional safeguard.

## Verification Plan

### Manual Verification
- Run `./gradlew :app:bundleRelease` to confirm the build completes without the `'other' has different root` error.
- Verify that the App Bundle is still generated at `app/build/outputs/bundle/release/`.
