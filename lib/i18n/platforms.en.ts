import type { Platforms } from "./platforms";

export const platformsEn: Platforms = {
  win: {
    meta: {
      title: "Pier Dock for Windows 11 and 10: free taskbar replacement",
      description:
        "Replace the Windows taskbar with a free, open-source dock: pinned apps, widgets, tray, and Ctrl+Alt+1–9 shortcuts. For Windows 10 and 11.",
      ogAlt: "Pier for Windows: a dock where the taskbar was.",
    },
    title: "A dock for Windows, where the taskbar was.",
    subtitle:
      "Pier Dock is a free, open-source dock for Windows 10 and 11. It takes over from the taskbar and adds widgets, profiles, and a shortcut for every app.",
    nativeBar: "Taskbar",
    stageCaption:
      "Pier hides the taskbar while it runs and brings it back when you quit. You choose on first launch.",
    changesTitle: { lead: "Made for Windows.", rest: "What the dock does here." },
    changes: [
      {
        lead: "The taskbar steps aside.",
        rest: "It comes back when Pier quits. If Pier is killed from Task Manager, a small helper restores it.",
      },
      {
        lead: "Your tray icons stay.",
        rest: "The tray widget opens the hidden icons. Do Not Disturb and keyboard layout have widgets too, only on Windows.",
      },
      {
        lead: "Ctrl+Alt+1 to 9.",
        rest: "Opens or focuses the app pinned in that position. If it is already in front, it minimizes.",
      },
      {
        lead: "No admin rights.",
        rest: "Pier installs in your user folder and updates itself from Settings.",
      },
      {
        lead: "Any edge, any monitor.",
        rest: "Put the dock on any side of the screen, or on all monitors with a different profile on each.",
      },
    ],
    installTitle: { lead: "Install it.", rest: "Then pick what the dock replaces." },
    steps: [
      {
        title: "Run the installer",
        body: "Download the .exe and open it. Pier installs to %LOCALAPPDATA%\\Pier without asking for an administrator.",
      },
      {
        title: "Get past SmartScreen",
        body: "The installer isn't code-signed yet, so Windows warns you the first time. Select More info, then Run anyway.",
      },
      {
        title: "Choose the taskbar",
        body: "On first launch, Settings asks whether Pier should replace the taskbar. It stays visible until you decide.",
      },
    ],
    factsTitle: { lead: "Before you install.", rest: "Requirements and limits." },
    facts: [
      { term: "System", detail: "Windows 10 or Windows 11, x64" },
      {
        term: "Code signing",
        detail:
          "Not signed yet, so SmartScreen shows a warning on first launch. We are applying for free code signing by [SignPath.io](signpathIo), with a certificate from [SignPath Foundation](signpathFoundation). See the [code signing policy](signing).",
      },
      {
        term: "Updates",
        detail:
          "Checked every 12 hours and installed from Settings. Pier never restarts on its own.",
      },
      { term: "Settings file", detail: "%APPDATA%\\pier\\config.json" },
      { term: "License", detail: "GPL-3.0 or later. Free, with the source on GitHub." },
    ],
    faq: [
      {
        q: "Can I get a Mac-style dock on Windows?",
        a: "Yes. Pier puts a dock on any edge of the screen in Windows 10 and 11, with your apps, open windows, and widgets. It can replace the taskbar or sit alongside it.",
      },
      {
        q: "Does Pier work on Windows 11?",
        a: "Yes. Pier supports Windows 11 and Windows 10 on x64 computers.",
      },
      {
        q: "Can Pier replace the Windows taskbar?",
        a: "Yes. Pier can hide the taskbar and take its place, and it restores the taskbar when it quits. You can also keep both.",
      },
      {
        q: "The taskbar didn't come back. What do I do?",
        a: "Run %LOCALAPPDATA%\\Pier\\pier.exe --restore-taskbar in a Command Prompt. It restores the taskbar without opening Pier.",
      },
      {
        q: "Why does Windows warn me about the installer?",
        a: "Because the installer isn't code-signed yet. Select More info and then Run anyway. The source code is public on GitHub.",
      },
    ],
  },
  mac: {
    meta: {
      title: "Pier Dock for Mac: a free alternative to the macOS Dock",
      description:
        "A free, open-source Dock alternative for macOS 12 or later: widgets, profiles, and ⌃ ⌥ 1–9 shortcuts. Apple silicon and Intel.",
      ogAlt: "Pier for macOS: the Dock, with room for more.",
    },
    title: "A dock for Mac, with room for more.",
    subtitle:
      "Pier Dock is a free, open-source alternative to the macOS Dock. It keeps your apps where you expect them and adds widgets, profiles, and app shortcuts.",
    nativeBar: "Dock",
    stageCaption:
      "macOS doesn't let apps remove the Dock. Pier keeps it hidden while it runs and restores your settings when you quit.",
    changesTitle: { lead: "Made for the Mac.", rest: "What the dock does here." },
    changes: [
      {
        lead: "The Dock stays out of the way.",
        rest: "Pier sets it to auto-hide with a very long delay, then puts your original preferences back when it quits.",
      },
      {
        lead: "Music without switching apps.",
        rest: "The media widget controls Spotify and Music.",
      },
      {
        lead: "⌃ ⌥ 1 to 9.",
        rest: "Opens or focuses the app pinned in that position. If it is already in front, it minimizes.",
      },
      {
        lead: "Volume per app.",
        rest: "Turn one app down and leave the rest alone, on macOS 14.2 or later.",
      },
      {
        lead: "Native on both chips.",
        rest: "One universal app for Apple silicon and Intel Macs.",
      },
    ],
    installTitle: { lead: "Install it.", rest: "macOS asks a few questions first." },
    steps: [
      {
        title: "Drag Pier to Applications",
        body: "Download the .dmg, open it, and drag Pier into the Applications folder.",
      },
      {
        title: "Allow the first launch",
        body: "The app isn't signed with an Apple Developer ID yet. Go to System Settings > Privacy & Security and select Open Anyway, or run this in Terminal:",
        code: "xattr -dr com.apple.quarantine /Applications/Pier.app",
      },
      {
        title: "Grant Accessibility",
        body: "Pier needs it to list, focus, minimize, and close windows. Without it, you can still open, focus, hide, and quit apps.",
      },
    ],
    factsTitle: { lead: "Before you install.", rest: "Requirements and limits." },
    facts: [
      { term: "System", detail: "macOS 12 or later, on Apple silicon or Intel" },
      {
        term: "Maximized windows",
        detail:
          "They extend under the dock, because macOS doesn't let apps reserve screen space. Turn on Hide automatically to avoid it.",
      },
      {
        term: "Permissions",
        detail:
          "Until the app is signed, macOS asks for Accessibility and the recording permissions again after each update.",
      },
      { term: "Media widget", detail: "Spotify and Music only" },
      { term: "License", detail: "GPL-3.0 or later. Free, with the source on GitHub." },
    ],
    faq: [
      {
        q: "Can Pier replace the macOS Dock?",
        a: "In practice, yes. macOS doesn't allow removing the Dock, so Pier keeps it hidden while it runs and restores your settings when it quits.",
      },
      {
        q: "Does Pier run on Apple silicon?",
        a: "Yes. Pier is a universal app that runs natively on Apple silicon and Intel Macs, on macOS 12 or later.",
      },
      {
        q: "Why does macOS say it can't verify Pier?",
        a: "Because Pier isn't signed with an Apple Developer ID yet. Allow it in System Settings > Privacy & Security with Open Anyway.",
      },
      {
        q: "Which permissions does Pier need?",
        a: "Accessibility is the main one, used to control windows. Others, such as Automation and Screen Recording, are requested only when you use the feature that needs them.",
      },
    ],
  },
  linux: {
    meta: {
      title: "Pier Dock for Linux: a free dock for GNOME and KDE",
      description:
        "A free, open-source dock for Linux with widgets and app shortcuts. Works on GNOME 45 to 51 and KDE Plasma 6, on Wayland and X11.",
      ogAlt: "Pier for Linux: one dock for GNOME and Plasma.",
    },
    title: "A dock for Linux, on GNOME and Plasma.",
    subtitle:
      "Pier Dock is a free, open-source dock for Linux. It runs on GNOME 45 to 51 and KDE Plasma 6, on Wayland and X11, and installs with one command.",
    nativeBar: "Dash",
    stageCaption:
      "On GNOME, the Pier extension hides the Dash and draws the glass behind the dock. The Dash comes back when you quit.",
    changesTitle: { lead: "Made for your desktop.", rest: "What the dock does here." },
    changes: [
      {
        lead: "GNOME, through an extension.",
        rest: "It lets Pier see and focus windows, reserve screen space, blur the background, and register shortcuts.",
      },
      {
        lead: "Plasma 6, with nothing extra.",
        rest: "Pier runs as a native layer surface on Wayland and lists, controls, and makes room for windows through KWin.",
      },
      {
        lead: "Sway and Hyprland too.",
        rest: "On wlroots compositors, Pier lists and controls windows and reserves screen space.",
      },
      {
        lead: "Ctrl+Alt+1 to 9.",
        rest: "On GNOME and Plasma, opens or focuses the app pinned in that position.",
      },
      {
        lead: "No sudo, no FUSE.",
        rest: "The installer checks the SHA-256 of the download and keeps everything in your home folder.",
      },
    ],
    installTitle: { lead: "One command.", rest: "Or a .deb, or the AppImage." },
    steps: [
      {
        title: "Run the installer as your normal user",
        body: "It downloads the latest AppImage, verifies it, and adds Pier to your application menu.",
        code: "curl -fsSL https://github.com/morfhq/pier-dock/releases/latest/download/install.sh | sh",
      },
      {
        title: "On GNOME, install the extension",
        body: "Open Pier's settings, select Install extension, then log out and back in. On KDE Plasma, skip this step.",
      },
      {
        title: "Choose the Dash",
        body: "On first launch, Settings asks whether Pier should replace it. It stays visible until you decide.",
      },
    ],
    factsTitle: { lead: "Before you install.", rest: "Requirements and limits." },
    facts: [
      {
        term: "Desktop",
        detail: "GNOME 45 to 51 or KDE Plasma 6. Sway and Hyprland with fewer integrations.",
      },
      { term: "Architecture", detail: "x86_64 only. There is no ARM build yet." },
      {
        term: "System libraries",
        detail: "glibc 2.35 or later. Alpine and a stock NixOS aren't supported.",
      },
      {
        term: "Updates",
        detail:
          "In the app for the AppImage and the installer. The .deb is updated by hand from the releases page.",
      },
      { term: "License", detail: "GPL-3.0 or later. Free, with the source on GitHub." },
    ],
    faq: [
      {
        q: "Does Pier work on Wayland?",
        a: "Yes. Pier works on Wayland and X11. On GNOME it uses its own Shell extension, and on KDE Plasma 6 it runs as a native layer surface.",
      },
      {
        q: "Does Pier work on KDE Plasma?",
        a: "Yes, on KDE Plasma 6, with no extension to install.",
      },
      {
        q: "Which Linux distributions can run Pier?",
        a: "Any x86_64 distribution with glibc 2.35 or later and a supported desktop. Builds are made on Ubuntu 22.04. Alpine and a stock NixOS aren't supported.",
      },
      {
        q: "How do I uninstall Pier on Linux?",
        a: "If you used install.sh, close Pier and run sh install.sh --uninstall. Your settings are kept.",
      },
    ],
  },
};
