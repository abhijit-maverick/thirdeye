# Third Eye — ESP Trainer · APK build guide

Single-page HTML app wrapped with Capacitor. Builds in GitHub Codespaces with the
same Java 17 + Gradle pipeline used for the Japa counter (no EAS needed).

## One-time setup (in Codespaces)

```bash
# Node 20 is preinstalled in Codespaces. Java 17 + Android SDK:
sudo apt-get update && sudo apt-get install -y openjdk-17-jdk
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64

# Android command-line tools (~500 MB total)
mkdir -p $HOME/android-sdk/cmdline-tools && cd $HOME/android-sdk/cmdline-tools
curl -o tools.zip https://dl.google.com/android/repository/commandlinetools-linux-11076708_latest.zip
unzip tools.zip && mv cmdline-tools latest
export ANDROID_HOME=$HOME/android-sdk
export PATH=$PATH:$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools
yes | sdkmanager --licenses
sdkmanager "platform-tools" "platforms;android-34" "build-tools;34.0.0"
```

## Project setup

```bash
cd esp-app
npm install
npx cap add android          # generates the android/ folder
npx cap sync android
```

## Build the APK

```bash
cd android
# low-memory single-worker config (same trick as the Japa build):
echo "org.gradle.jvmargs=-Xmx2048m" >> gradle.properties
echo "org.gradle.workers.max=1" >> gradle.properties
./gradlew assembleDebug
```

APK lands at:
`android/app/build/outputs/apk/debug/app-debug.apk`

Download it from the Codespaces file explorer → transfer to the OnePlus 15 →
allow "install unknown apps" → install.

## Notifications

`www/notifications.js` schedules **2 quote notifications per day at random times
(08:30–21:30, ≥3h apart) for a rolling 7 days**, re-scheduled on every app launch.
Quotes come from `www/quotes.js` (150 original lines — extend freely, one string
per line). On Android 13+ the app will ask for notification permission on first
launch. In a plain browser the scheduler is a silent no-op, so the HTML file
still works standalone for prototyping.

## Iterating

Edit `www/index.html`, then:

```bash
npx cap sync android && cd android && ./gradlew assembleDebug
```

## Release build (later)

`./gradlew assembleRelease` + a signing keystore. Do this only when you're ready
for Play Store / wider sharing; debug APK is fine for personal testing.
