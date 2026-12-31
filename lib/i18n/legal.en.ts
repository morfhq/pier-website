import type { Legal } from "./legal";

export const legalEn: Legal = {
  updated: "Last updated {date}",
  "code-signing-policy": {
    meta: {
      title: "Pier Dock: code signing policy",
      description:
        "How Windows releases of Pier are built, approved, and signed, and who is responsible for each step.",
    },
    title: "Code signing policy",
    intro: "How Windows releases of Pier are built, approved, and signed.",
    sections: [
      {
        title: "Status",
        paragraphs: [
          "Pier's Windows installer isn't signed yet. This policy applies from the first signed release.",
          "Signed releases will carry this notice: Free code signing provided by [SignPath.io](signpathIo), certificate by [SignPath Foundation](signpathFoundation).",
          "On those releases, Windows will show SignPath Foundation as the publisher.",
        ],
      },
      {
        title: "What is signed",
        paragraphs: [
          "Only the Windows installer and the Pier program inside it, built by GitHub Actions from the public [source code](repo). The macOS and Linux downloads aren't covered.",
          "Pier is a [Morf](morf) project, released under the [GNU GPL v3.0 or later](license). Morf also works on private projects. None of their code is part of Pier, and none of them are signed under this policy.",
        ],
      },
      {
        title: "Team roles",
        facts: [
          {
            term: "Authors",
            detail:
              "Nathan Ferreira, Matheus Basilio, and the other maintainers with write access to the repository.",
          },
          {
            term: "Reviewers",
            detail:
              "Nathan Ferreira and Matheus Basilio. They review every change from people without write access before it is merged.",
          },
          { term: "Approvers", detail: "Nathan Ferreira. Approves each release for signing." },
        ],
        paragraphs: [
          "Everyone in the roles below must use multi-factor authentication on GitHub and SignPath.",
        ],
      },
      {
        title: "How a release is signed",
        paragraphs: [
          "A version tag starts the build on GitHub Actions. It only goes ahead if the tests passed for that exact commit.",
          "An approver then checks the version and the commit, and approves the signing request by hand. No release is signed automatically.",
        ],
      },
      {
        title: "Changes to your system",
        paragraphs: [
          "Pier asks on first launch before it replaces the taskbar, and brings the taskbar back when it quits. To remove Pier, use Installed apps in Windows Settings.",
        ],
      },
      {
        title: "Privacy",
        paragraphs: [
          "Pier has no telemetry. The [privacy policy](privacy) lists every service it connects to and how to turn each one off.",
        ],
      },
      {
        title: "Report a problem",
        paragraphs: [
          "If a signed file looks wrong or doesn't match a published release, [open an issue](issues).",
        ],
      },
    ],
  },
  privacy: {
    meta: {
      title: "Pier Dock: privacy policy",
      description:
        "Pier has no telemetry and no accounts. See every service the app connects to, what it sends, and how to turn it off.",
    },
    title: "Privacy policy",
    intro:
      "Pier has no telemetry, no ads, and no Pier account. The app connects to other services only for the features below.",
    sections: [
      {
        title: "What stays on your computer",
        paragraphs: [
          "Your settings, pinned apps, profiles, reminders, open windows, and notifications. The AI usage and AI agents widgets read files that those tools already keep on your disk, and send nothing.",
          "Your GitHub token, brapi key, and calendar address are kept in your system's password store. Each one is sent only to the service it belongs to.",
        ],
      },
      {
        title: "What Pier connects to",
        paragraphs: [
          "Like any website you visit, these services see your IP address. Each has its own privacy policy.",
        ],
        facts: [
          {
            term: "Updates",
            detail:
              "Pier asks GitHub for the latest version when it starts and every 12 hours. On by default. Turn it off in Settings > General.",
          },
          {
            term: "GitHub widgets",
            detail:
              "Fetch your pull requests, reviews, commits, and contributions from GitHub, with the token you saved or the one from the GitHub CLI if you are signed in to it. On by default. To stop, turn off the GitHub widgets in every profile.",
          },
          {
            term: "Pipeline",
            detail: "Fetches the GitHub Actions runs of the repositories you add. Off by default.",
          },
          {
            term: "Weather",
            detail:
              "Sends the city you search for, and then its coordinates, to [Open-Meteo](openMeteo). Pier doesn't detect your location. Off by default.",
          },
          {
            term: "Market",
            detail:
              "Sends the symbols you follow to brapi (stocks) and CoinGecko (crypto), and loads their logos. Off by default.",
          },
          {
            term: "Calendar",
            detail: "Downloads the calendar from the address you enter. Off by default.",
          },
          {
            term: "Media player",
            detail:
              "On macOS and Linux, downloads the album cover from the address the player provides, such as Spotify's. On by default. Turn it off in Settings > Widgets.",
          },
          {
            term: "Pokémon",
            detail: "Downloads the list and the images from PokéAPI and GitHub. Off by default.",
          },
        ],
      },
      {
        title: "Reports you send",
        paragraphs: [
          "When you report a problem or suggest a feature, your text becomes a public issue on GitHub. Problem reports include your Pier version, system, and processor type, plus the desktop environment on Linux. Recent logs are included only if you attach them. They can contain file paths and window titles, so review them first.",
          "If Pier is connected to GitHub, the issue is created with your account. Otherwise it goes through a small relay we run on Cloudflare, which uses your IP address to limit repeated reports and doesn't add it to the issue.",
        ],
      },
      {
        title: "Windows",
        paragraphs: [
          "Pier draws its interface with Microsoft Edge WebView2, a Windows component that can send diagnostic data to Microsoft. Microsoft explains it in [Data and privacy in WebView2](webview).",
        ],
      },
      {
        title: "This website",
        paragraphs: [
          "pierdock.dev counts visits with [Vercel Web Analytics](vercel), which doesn't use cookies. Downloads come from GitHub, under [GitHub's privacy statement](github).",
        ],
      },
      {
        title: "Questions and changes",
        paragraphs: [
          "Pier is a [Morf](morf) project. For questions, [open an issue](issues); issues are public, so leave personal data out. When this policy changes, the date at the top changes too.",
        ],
      },
    ],
  },
};
