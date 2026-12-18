window.BENCHMARK_DATA = {
  "lastUpdate": 1797610129232,
  "repoUrl": "https://github.com/OpenDevicePartnership/odp-embedded-controller",
  "entries": {
    "dev-npcx": [
      {
        "commit": {
          "author": {
            "email": "tcdknutson@gmail.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "committer": {
            "email": "tcdknutson@gmail.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "distinct": true,
          "id": "f80d37ffcc859aa77e0f70cbe2081eb7cccb9cb1",
          "message": "benchmark: push gh-pages with GITHUB_TOKEN instead of deploy key\n\nThe upstream workflow expects a DEPLOY_KEY secret for SSH auth; that\nsecret doesn't exist in this repo, so actions/checkout silently falls\nback to HTTPS + the ephemeral GITHUB_TOKEN extraheader. The explicit\n`-c http.https://github.com/.extraheader=` on the manual push then\nclears that token, leaving the push with no credentials:\n\n  fatal: could not read Username for 'https://github.com':\n    No such device or address\n\nThe job already declares `permissions: contents: write`, so\nGITHUB_TOKEN has enough scope to push benchmark data to gh-pages.\nDrop the ssh-key argument from checkout and let the default auth\nflow the benchmark action sets up survive into the push step.\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>",
          "timestamp": "2026-04-16T15:50:22-07:00",
          "tree_id": "00b4247c962001a0bd26e47036905a4599ec39af",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/f80d37ffcc859aa77e0f70cbe2081eb7cccb9cb1"
        },
        "date": 1776380749142,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 78.43,
            "unit": "KiB",
            "extra": "RAM Size: 7.48 KiB\nDependency Count: 356\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dymk@users.noreply.github.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4eb2158253ef1bc4dcfa46ed749aca164ab6de07",
          "message": "chore: initialize cargo-vet (#3)\n\n* chore: initialize cargo-vet\n\nInitialize cargo-vet for each of the 3 platform crates (dev-imxrt,\ndev-npcx, dev-qemu). Each platform has its own supply-chain/ store\nwith audits.toml, config.toml, and imports.lock — matching cargo-vet's\nper-workspace design (each platform has its own Cargo.lock and dep\ngraph, so a shared store would not satisfy cargo-vet's policy\nvalidation).\n\nProcess documentation lives at docs/supply-chain.md (single shared\ncopy at repo root rather than duplicated into each store).\n\nImports the OpenDevicePartnership, bytecode-alliance, google, and\nmozilla audit sources, mirroring the embedded-services pattern.\n\nAdds two CI workflows:\n- cargo-vet.yml: matrix per platform, runs 'cargo vet --locked' from\n  each platform/<dev-*>/ directory.\n- cargo-vet-pr-comment.yml: workflow_run-triggered, downloads the\n  per-platform pr-* artifacts via merge-multiple, posts the audit\n  questionnaire on failure and updates to a success message on pass.\n\nAll 3 platforms pass 'cargo vet --locked'.\n\n* chore(cargo-vet): apply review feedback\n\n- pin rust toolchain via dtolnay/rust-toolchain\n- pass --locked to cargo install cargo-vet\n- skip pr-comment job on cancelled upstream runs\n- link docs/supply-chain.md at workflow_run head_sha (works on open PRs)\n- 'Github' -> 'GitHub'",
          "timestamp": "2026-04-21T09:36:46-05:00",
          "tree_id": "d9e241e6676d3f1f9e7f999c3ad3b6a88d4095fb",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/4eb2158253ef1bc4dcfa46ed749aca164ab6de07"
        },
        "date": 1776782355314,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 78.32,
            "unit": "KiB",
            "extra": "RAM Size: 7.48 KiB\nDependency Count: 356\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "43c220b30d49f9bab9f2da8b72a5ccfa0a5c3aad",
          "message": "platform-common: Downgrade embedded-mcu-hal (#4)",
          "timestamp": "2026-04-21T11:05:13-05:00",
          "tree_id": "51cd7477d05c3b0e4b2afb8ee7b311d7c745744b",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/43c220b30d49f9bab9f2da8b72a5ccfa0a5c3aad"
        },
        "date": 1776787649929,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 78.32,
            "unit": "KiB",
            "extra": "RAM Size: 7.48 KiB\nDependency Count: 356\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1733a4007743ca2b6cc9144c1f0f81ebdb2818ec",
          "message": "Add platform-common to clippy CI job (#5)",
          "timestamp": "2026-04-21T12:18:54-05:00",
          "tree_id": "4b3cc9dc3d9d00003e1bc30ab4332d882c3d8d1c",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/1733a4007743ca2b6cc9144c1f0f81ebdb2818ec"
        },
        "date": 1776792024278,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 78.32,
            "unit": "KiB",
            "extra": "RAM Size: 7.48 KiB\nDependency Count: 356\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0f515a4ab25809d15b4df5fe9705ebf71a7e8e6c",
          "message": "dev-qemu: Update to use async UART (#9)\n\nJust finished adding async support to the embassy qemu riscv HAL: https://github.com/kurtjd/qemu-riscv-rs/pull/1\n\nSo this updates the `dev-qemu` platform to use it, which resolves the task starvation issue. I'm not sure if QEMU exposes the hardware flow control interface externally so had to go with a buffered UART approach to prevent the 16 byte RX FIFO from being overrun.\n\nResolves #7",
          "timestamp": "2026-04-23T15:35:30-07:00",
          "tree_id": "8ee276ef1b936020472f81919ed9fe3d8b0abf9b",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/0f515a4ab25809d15b4df5fe9705ebf71a7e8e6c"
        },
        "date": 1776983825111,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 78.32,
            "unit": "KiB",
            "extra": "RAM Size: 7.48 KiB\nDependency Count: 356\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45800072+williampMSFT@users.noreply.github.com",
            "name": "Billy Price",
            "username": "williampMSFT"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "78c2e985c5faba85cc4d6e13d915b809f5087859",
          "message": "Uptake embedded-services commit 01bc3655 #8\n\nThis change updates the version of embedded-services to commit 01bc3655b3afe01f7d8c92ed855f7befad571e52.\nThere are a number of changes associated with this version of embedded-services:\n- Updates to embassy transitive dependencies:\n  - embassy-executor bumped to v0.10.0\n    - changed task creation slightly due to removal of spawner.must_spawn()\n    - platform features renamed from 'arch-*' to 'platform-*'\n  - embassy-sync updated to v0.8.0\n  - embedded-mcu-hal updated from git to crates.io v0.2.0\n    - new version renamed several types and functions for nvram and clocks\n- Updates to embedded-services itself\n  - thermal, battery, and time-alarm services split interface into traits\n  - thermal, battery, and time-alarm services split relay handling into a separate object\n  - thermal, battery, and time-alarm services moved to uniform-init spawning\n  - thermal service interface reworked substantially to support interface changes\n  - thermal and battery services moved to be generic over some hardware-specific types\n    - required moving the OdpRelayHandler definition out of platform_common because the type needs to be different on different hardware",
          "timestamp": "2026-04-23T17:16:22-07:00",
          "tree_id": "41b6de49677d4aa0776c0ce57e13a6801724c9a0",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/78c2e985c5faba85cc4d6e13d915b809f5087859"
        },
        "date": 1776989879375,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 71.45,
            "unit": "KiB",
            "extra": "RAM Size: 6.08 KiB\nDependency Count: 362\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "29d4fe988c83f4502c47c572a1bd6509c1be0075",
          "message": "Ignore bare-metal in deny.toml (#11)",
          "timestamp": "2026-04-30T14:30:25-07:00",
          "tree_id": "7f8a8e68994beb214089bfb9ae49d8c53615e1d8",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/29d4fe988c83f4502c47c572a1bd6509c1be0075"
        },
        "date": 1777584718061,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 71.45,
            "unit": "KiB",
            "extra": "RAM Size: 6.08 KiB\nDependency Count: 362\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "139205137+jerrysxie@users.noreply.github.com",
            "name": "Jerry Xie",
            "username": "jerrysxie"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a4d75129297945d2bfc38d26413c6f78beef4593",
          "message": "Update LICENSE copyright and add AI attribution instructions (#13)\n\n* Update LICENSE copyright and add AI attribution instructions\n\n* Consolidate copilot-instructions commit message section\n\nRemove duplicate commit message guidance and normalize heading\nlevels for Commit Messages, AI Attribution, and Formatting\nsections to ### (h3) for consistency with the rest of the file.",
          "timestamp": "2026-05-06T15:35:02-07:00",
          "tree_id": "48c9ca3e0f5978e2274e987ea5e4ba46ca3be5d7",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/a4d75129297945d2bfc38d26413c6f78beef4593"
        },
        "date": 1778106999511,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 71.45,
            "unit": "KiB",
            "extra": "RAM Size: 6.08 KiB\nDependency Count: 362\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "matteotullo@microsoft.com",
            "name": "Matteo Tullo",
            "username": "tullom"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "028f621c94898a6d7ad4a365e9d53630e49691be",
          "message": "Initialize dev-mcxa platform (#12)\n\n* Initialize dev-mcxa platform\n\n- Add Cargo.toml for the dev-mcxa platform with dependencies for cortex-m, defmt, and embassy.\n- Create build.rs to manage memory.x file for linker.\n- Add VSCode workspace configuration for the dev-mcxa project.\n- Implement Board struct for UART communication using embassy-mcxa.\n- Create main.rs to initialize the platform and spawn UART service task.\n- Implement UartAdapter to bridge embedded-io-async traits for UART communication.\n\n* add workflows\n\n* Address review comments\n\n- Updated embassy dependencies in Cargo.toml to pin to a specific git hash.\n- Increased RAM size in memory.x from 128K to 244K.\n- Refactored UART to use BBQ with DMA support.\n- Added clocks.rs for clock configuration management.\n- Adjusted main.rs to utilize the new clock configuration.\n\n* Init cargo-vet\n\n* Fix silent linker failures\n\n* Fold dev-mcxa into shared tooling and lints\n\nNow that dev-mcxa builds cleanly, treat it like the other dev-*\ntargets across CI and docs.\n\n- Add dev-mcxa to scripts/check-all.sh and mention it in README.md\n  and docs/supply-chain.md\n- Enable the standard deny lints and bump to edition 2024\n- Alias embedded-io{,-async} 0.6 and 0.7 as distinct packages and\n  switch the LPUART adapter to the 0.6 traits required by\n  uart-service\n- Drop the 3 s startup delay and tidy clocks.rs imports\n\n* cargo vet: import more audits and prune exemptions\n\n* Update README and supply-chain documentation; fix memory.x comments for clarity\n\n---------\n\nCo-authored-by: Matteo Tullo <tullom@mcmaster.ca>\nCo-authored-by: Jerry Xie <139205137+jerrysxie@users.noreply.github.com>\nCo-authored-by: Jerry Xie <jerryxie@microsoft.com>",
          "timestamp": "2026-05-12T10:32:15-07:00",
          "tree_id": "30a772cefcf4020f1a1c84ca659c0d64a4675503",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/028f621c94898a6d7ad4a365e9d53630e49691be"
        },
        "date": 1778607235932,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 71.45,
            "unit": "KiB",
            "extra": "RAM Size: 6.08 KiB\nDependency Count: 362\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ef14be12c8129f98ee8335164548eed4d36aa30c",
          "message": "dev-qemu: Add integration test to CI (#14)\n\n* dev-qemu: Add integration test to CI\n\nAssisted-by: GitHub Copilot:claude-opus-4.6\nSigned-off-by: Kurtis Dinelle <kdinelle@microsoft.com>\n\n* dev-qemu: Address Copilot's suggestion\n\nAssisted-by: GitHub Copilot:claude-opus-4.6\nSigned-off-by: Kurtis Dinelle <kdinelle@microsoft.com>\n\n* dev-qemu: Install libudev-dev in job\n\nAssisted-by: GitHub Copilot:claude-opus-4.6\nSigned-off-by: Kurtis Dinelle <kdinelle@microsoft.com>\n\n* Add timeout/polling\n\n---------\n\nSigned-off-by: Kurtis Dinelle <kdinelle@microsoft.com>\nCo-authored-by: Jerry Xie <139205137+jerrysxie@users.noreply.github.com>",
          "timestamp": "2026-05-13T09:52:54-07:00",
          "tree_id": "cc706e846dddb0ee9b8d27900a2fd90d9c0bb78a",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/ef14be12c8129f98ee8335164548eed4d36aa30c"
        },
        "date": 1778691267599,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 71.45,
            "unit": "KiB",
            "extra": "RAM Size: 6.08 KiB\nDependency Count: 362\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "matteotullo@microsoft.com",
            "name": "Matteo Tullo",
            "username": "tullom"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "186d487c74725951059c5e73035036f06074a324",
          "message": "Fix UART mapping in dev-mcxa platform to use LPUART2 instead of LPUART3 (#17)",
          "timestamp": "2026-05-14T13:59:36-07:00",
          "tree_id": "23d5ec17b1f84c90a4ab33121bbdd98074b184a5",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/186d487c74725951059c5e73035036f06074a324"
        },
        "date": 1778792472089,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 71.45,
            "unit": "KiB",
            "extra": "RAM Size: 6.08 KiB\nDependency Count: 362\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0cde32f7405ea47765a0a716ca5f89a3d1863bb4",
          "message": "Update embedded-services + hals (#16)\n\n* Update embedded-services + hals\n\n* Remove unused embedded-io-async dep\n\n* Add cargo-vet audits and refresh imports for updated embassy dependencies\n\nAssisted-by: copilot-cli:claude-opus-4.6 cargo-vet",
          "timestamp": "2026-05-15T08:42:28-07:00",
          "tree_id": "662a01f3fd89ebdd38fc6bbf0b0a74aeac7777f5",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/0cde32f7405ea47765a0a716ca5f89a3d1863bb4"
        },
        "date": 1778859824841,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 71.34,
            "unit": "KiB",
            "extra": "RAM Size: 6.08 KiB\nDependency Count: 312\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dymk@users.noreply.github.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d3ae374f519792cd24f68127bd9eedae2e688483",
          "message": "Bump embedded-services, EC_TEST_CLI_REV, and embassy-time pins (#19)\n\n* Bump embedded-services, EC_TEST_CLI_REV, and embassy-time pins\n\nUpdate the embedded-services lockfile pins across all platforms to\npick up the v0.2.0 branch HEAD (f1f1e087), which includes:\n- PR #852: uart-service Service<R, M> generic over MctpMedium\n- PR #854: v0.2.0 mergeback (heapless 0.9.2, embassy-time 0.5.1)\n\nMigrate all platforms from the removed Service::new(relay) API to\nDefaultService::default_smbusespi(relay), which preserves the\nSmbusEspi wire format used by existing hardware platforms.\n\nBump EC_TEST_CLI_REV from e674ca93 to d705cd4f to pick up\nodp-platform-common PR #92, which adds SMBus PEC byte support to\nec-test-cli's serial transport — required by the post-#852\nSmbusEspiMedium.\n\nBump dev-npcx embassy-time pins from 0.5.0 to 0.5.1 and\nembassy-time-driver from 0.2.1 to 0.2.2, matching the transitive\nrequirements from the updated embedded-services.\n\nAssisted-by: GitHub Copilot CLI:claude-opus-4.6-1m-internal\n\n* Add cargo-vet exemptions for bumped dependencies\n\nAdd safe-to-deploy exemptions for crate versions pulled in by the\nembedded-services v0.2.0 pin advancement. All are minor/patch version\nbumps of existing dependencies, except hashbrown 0.17.1 (new transitive\nfrom heapless 0.9).\n\nAssisted-by: GitHub Copilot CLI:claude-opus-4.6-1m-internal\n\n* Fix stale embassy-sync policy rev in dev-npcx cargo-vet config\n\nReplace the rev-pinned policy key for embassy-sync with a generic\n[policy.embassy-sync] entry (matching dev-imxrt's approach), and add\nan exemption for the new git rev. The old rev (c8715fc1) no longer\nmatches the lockfile (e9c32931) after the embedded-services bump.\n\nAssisted-by: GitHub Copilot CLI:claude-opus-4.6-1m-internal",
          "timestamp": "2026-05-20T22:34:59-05:00",
          "tree_id": "e1eaae3fb4dddfd9383ef1aba28f8c85eff9a65b",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/d3ae374f519792cd24f68127bd9eedae2e688483"
        },
        "date": 1779334596323,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 64.29,
            "unit": "KiB",
            "extra": "RAM Size: 6.09 KiB\nDependency Count: 312\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dymk@users.noreply.github.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f9f79d638da50f8b83ae030c3764aebd38c7004d",
          "message": "chore: migrate embedded-services pins from v0.2.0 to main (#23)\n\nUpdate all platform Cargo.toml files to reference the main branch\nof embedded-services instead of v0.2.0. The APIs are identical since\nPR #852 was merged to both branches, so no code changes are needed.\n\nThis ensures consistent trait resolution across all platforms and\nprepares for upcoming features that target the main branch.",
          "timestamp": "2026-05-26T11:33:34-07:00",
          "tree_id": "0c49c2f3cd3e8ab1dc26c62e7108505bc1be9b77",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/f9f79d638da50f8b83ae030c3764aebd38c7004d"
        },
        "date": 1779820509679,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 64.29,
            "unit": "KiB",
            "extra": "RAM Size: 6.09 KiB\nDependency Count: 313\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "blakejackson312006@gmail.com",
            "name": "Blake Jackson",
            "username": "bjackson312006"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "95d998c2b5f563f5b1899870ac93517c83ff1a9a",
          "message": "Dev Platform for MEC1723 (#25)\n\n* basic setup\n\n* board.rs updated\n\n* compiled successfully\n\n* fixed comments in memory.x\n\n* updated config.toml\n\n* j-link issue\n\n* rtt works\n\n* no more uart error\n\n* buffered uart\n\n* rebase\n\n* update embassy-microchip fork and turn off [TRACE] logs\n\n* removed custom yaml, adjusted memory.x and link_ram.x to be consistent with the embassy example\n\n* renamed to dev-mec, changed Cargo.toml dependency branches\n\n* update deleted files on gh?\n\n* updated embedded-services to main",
          "timestamp": "2026-05-27T10:09:56-07:00",
          "tree_id": "d184055b8f2b4821faedef36f3e6c2385e9bf5e8",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/95d998c2b5f563f5b1899870ac93517c83ff1a9a"
        },
        "date": 1779901877347,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 64.29,
            "unit": "KiB",
            "extra": "RAM Size: 6.09 KiB\nDependency Count: 313\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "felipe.balbi@microsoft.com",
            "name": "Felipe Balbi",
            "username": "felipebalbi"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d6fb3ce5d9ae52ca51d6ef7b87518c6c4cb3c809",
          "message": "docs: add AGENTS.md and model-selection guidance (#26)\n\n* Add AGENTS.md for AI coding agents\n\nDocument the operational workflow autonomous coding agents need to\n\nbe productive in this repository: per-platform build/lint/test\n\ncommands, the no-workspace-root layout, required tooling\n\n(flip-link, cargo-deny), CI mirror script, code conventions\n\n(static allocation, Embassy async, defmt, lint strictness), and the\n\ncommit/AI-attribution/push policy.\n\nComplements .github/copilot-instructions.md, which remains the deep\n\nreference for architecture and conventions.\n\nAssisted-by: GitHub Copilot:claude-opus-4.7\n\n* docs(AGENTS.md): add model selection & cost discipline section\n\nAdds guidance on choosing between premium and cheap models for code-assistant work, including escalation/de-escalation triggers, sub-agent routing defaults, /fleet rules, and session-hygiene tips. Keeps premium reasoning for genuinely hard problems and routes mechanical work to cheaper models.\n\nAssisted-by: GitHub Copilot:claude-opus-4.7\n\n---------\n\nCo-authored-by: Kurtis Dinelle <kdinelle@microsoft.com>",
          "timestamp": "2026-05-28T14:15:50-07:00",
          "tree_id": "3706678d5b083a2b96f703e53cc322fda2233fb9",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/d6fb3ce5d9ae52ca51d6ef7b87518c6c4cb3c809"
        },
        "date": 1780003039589,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 64.31,
            "unit": "KiB",
            "extra": "RAM Size: 6.09 KiB\nDependency Count: 313\nVersion: rustc 1.96.0 (ac68faa20 2026-05-25)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8705e326ecb29e4074feaa73542245b2df716c99",
          "message": "dev-qemu: Update HAL and use custom QEMU (#28)\n\n* dev-qemu: Update HAL and use custom QEMU\n\n* Replace 'virt' with 'ec'",
          "timestamp": "2026-06-18T14:50:24-07:00",
          "tree_id": "76cad2ba1ca1e9b1c062a1eef1466a28d6cf86d2",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/8705e326ecb29e4074feaa73542245b2df716c99"
        },
        "date": 1781819502610,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 64.31,
            "unit": "KiB",
            "extra": "RAM Size: 6.09 KiB\nDependency Count: 313\nVersion: rustc 1.96.0 (ac68faa20 2026-05-25)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "41ef81a0248408ea7aaa8b1fb8de97c2074df7a6",
          "message": "dev-qemu: Add minimal tasks for completing HID handshake (#31)",
          "timestamp": "2026-06-26T13:37:08-07:00",
          "tree_id": "15f86488a49922cfd5f0838bbffe7f3b184957c5",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/41ef81a0248408ea7aaa8b1fb8de97c2074df7a6"
        },
        "date": 1782506312273,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 64.31,
            "unit": "KiB",
            "extra": "RAM Size: 6.09 KiB\nDependency Count: 313\nVersion: rustc 1.96.0 (ac68faa20 2026-05-25)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dymk@users.noreply.github.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "73b0db1a017cc9148666a4ef536f179794da6f9d",
          "message": "Modernize EC to embedded-services main (#33)\n\nBump the embedded-services git pin off the stale 62d4ea9 onto current\nmain (6d7dbbf, which carries the new default_mctp_serial constructor),\nporting the shared mock to the new battery Registration model and the\nnew spawn_service! init-closure form.\n\nplatform-common/src/mock:\n- battery.rs: rewrite to the fuel-gauge Registration model. The OEM\n  owns a Mutex<GlobalRawMutex, MockFuelGauge> and drives it directly;\n  the service is bs::Service::new(ArrayRegistration{..}). Replaces the\n  removed Device / MockBattery / execute_event API.\n- thermal.rs: wrap the sensor and fan spawn_service! args in the new\n  |resources| Service::new(resources, InitParams{..}) closures.\n- time_alarm.rs: switch to the positional tas::Service::new closure.\n- mod.rs: update the relay-handler battery type argument.\n\nBump all five platform locks (dev-mec was at 5cc395f1) and add\ncrc / crc-catalog / embedded-mcu-hal 0.3.0 cargo-vet exemptions to the\nfour CI platforms (dev-mec has no supply-chain store). No per-platform\ncode changes: every platform consumes platform_common::mock only.\n\ndev-qemu unifies embedded-mcu-hal on crates.io: time-alarm-service\n(from embedded-services main), embassy-qemu-riscv, and dev-qemu's own\nHID dep all use the crates.io 0.3.0 rather than mixing crates.io and\ngit sources of the identical crate, which collide on defmt's derive\nsymbols under LTO (surfaces only in the release build, not cargo check).\n\nUnblocks dropping the F1.1 fork [patch] override.\n\nAssisted-by: GitHub Copilot:claude-opus-4.8",
          "timestamp": "2026-06-29T12:04:54-07:00",
          "tree_id": "faa8eac9b7845c050e64a55529048dbc047da0db",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/73b0db1a017cc9148666a4ef536f179794da6f9d"
        },
        "date": 1782759982232,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 53.61,
            "unit": "KiB",
            "extra": "RAM Size: 4.69 KiB\nDependency Count: 319\nVersion: rustc 1.96.0 (ac68faa20 2026-05-25)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dymk@users.noreply.github.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ed17ddeb3c3150ce87ad8e3b8a2d96a12b414352",
          "message": "Switch all platforms to the MctpSerial uart-service (#36)\n\nEvery platform drove its uart-service through\n`DefaultService::default_smbusespi` (SMBus/eSPI framing). Switch all\nfive to `MctpSerialService::default_mctp_serial` so the EC link speaks\nDSP0253 serial (`MctpSerialMedium`) — the same framing the rest of the\nstack now uses — and retire the SMBus/eSPI path.\n\n`ec-test-cli` was updated to speak DSP0253 in odp-platform-common; bump\n`EC_TEST_CLI_REV` to that revision so the dev-qemu integration test\nexercises the unified wire format end to end.\n\nAssisted-by: GitHub Copilot:claude-opus-4.8",
          "timestamp": "2026-07-02T13:37:35-07:00",
          "tree_id": "b3ac045ad9b9b39b4e27e1b0746a4d2309b54a57",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/ed17ddeb3c3150ce87ad8e3b8a2d96a12b414352"
        },
        "date": 1783024745287,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 54.97,
            "unit": "KiB",
            "extra": "RAM Size: 4.69 KiB\nDependency Count: 319\nVersion: rustc 1.96.1 (31fca3adb 2026-06-26)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "philweber@microsoft.com",
            "name": "philgweber",
            "username": "philgweber"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a018ff0ca21ac95c84b3d3559bda0d11962a0344",
          "message": "Add project documentation mdBook (#39)\n\n* Add project documentation mdBook\n\nCreate a project-owned mdBook per RFC 0044 and migrate the EC\ninterface specification from the centralized documentation repository.\nAdd local build guidance and GitHub Pages publishing.\n\nAssisted-by: GitHub Copilot:gpt-5.6-sol\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* Fix documentation review typos\n\nCorrect the spelling, code identifier, and Markdown fence issues found during review so the imported documentation renders and reads correctly.\n\nAssisted-by: GitHub Copilot:gpt-5.6-sol\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>",
          "timestamp": "2026-08-20T13:22:01-07:00",
          "tree_id": "b1f370cb03268dec78b94d87a580f6abed52f8e8",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/a018ff0ca21ac95c84b3d3559bda0d11962a0344"
        },
        "date": 1787257408883,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 54.7,
            "unit": "KiB",
            "extra": "RAM Size: 5.10 KiB\nDependency Count: 319\nVersion: rustc 1.98.0 (88d9e12ae 2026-08-18)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "139205137+jerrysxie@users.noreply.github.com",
            "name": "Jerry Xie",
            "username": "jerrysxie"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "49bce1239bd736e4af4858259ab6f776a9619a75",
          "message": "docs: add Secure EC overview (#40)\n\n* docs: add Secure EC overview\n\nDocument the project's goals, architecture, security direction, and\nkey repositories in the mdBook. Link the overview from the README and\nfix existing Markdown lint issues.\n\nAssisted-by: GitHub Copilot:gpt-5.3-codex\n\n* docs: address Secure EC review feedback\n\nClarify that security features are planned and improve the overview's\narchitecture, virtual platform, and grammar descriptions.\n\nAssisted-by: GitHub Copilot:gpt-5.3-codex",
          "timestamp": "2026-08-28T12:43:07-05:00",
          "tree_id": "654f9045ce595a83833b5f0afa9952d9f978f78a",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/49bce1239bd736e4af4858259ab6f776a9619a75"
        },
        "date": 1787939072465,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 54.7,
            "unit": "KiB",
            "extra": "RAM Size: 5.10 KiB\nDependency Count: 319\nVersion: rustc 1.98.0 (88d9e12ae 2026-08-18)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "77b14e71c516e3658c8ed565ef2f91bfcf9b119b",
          "message": "Add option for explicit UART socket (#44)",
          "timestamp": "2026-09-04T11:08:03-07:00",
          "tree_id": "1ba9e754d801f9aa8b33095010b38c778234bbed",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/77b14e71c516e3658c8ed565ef2f91bfcf9b119b"
        },
        "date": 1788545373999,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 54.71,
            "unit": "KiB",
            "extra": "RAM Size: 5.10 KiB\nDependency Count: 319\nVersion: rustc 1.98.1 (48a229cea 2026-09-01)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "philweber@microsoft.com",
            "name": "philgweber",
            "username": "philgweber"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c845fde29f9a7aa59c6fd4f31d6c854cc1c01e90",
          "message": "Restructured the EC spec to include HID (#41)\n\n* Restructured the EC spec to include HID\n\n* Address EC specification review feedback\n\nRepair the restructured mdBook navigation and local image links. Clean up the HID descriptor sources so they remain valid Waratah/TOML and correct the reviewed report types and documentation text.\n\nAssisted-by: GitHub Copilot:gpt-5.6-sol\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* Fix flow diagrams and missing media\n\n* Add mermaid support\n\n* Updated to match latest docx documentation\n\n---------\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\nCo-authored-by: pgweber <pgweber.mail@gmail.com>",
          "timestamp": "2026-09-15T20:32:25-07:00",
          "tree_id": "037ec76ea89c39dd1a9a9e6d89a3571f3bf10436",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/c845fde29f9a7aa59c6fd4f31d6c854cc1c01e90"
        },
        "date": 1789529631380,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 54.71,
            "unit": "KiB",
            "extra": "RAM Size: 5.10 KiB\nDependency Count: 319\nVersion: rustc 1.98.1 (48a229cea 2026-09-01)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "philweber@microsoft.com",
            "name": "philgweber",
            "username": "philgweber"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f4758e3d30a774b94df3b7b0028f83841fc9c217",
          "message": "Clean up HUTRR document headers (#45)\n\n* Restructured the EC spec to include HID\n\n* Address EC specification review feedback\n\nRepair the restructured mdBook navigation and local image links. Clean up the HID descriptor sources so they remain valid Waratah/TOML and correct the reviewed report types and documentation text.\n\nAssisted-by: GitHub Copilot:gpt-5.6-sol\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* Fix flow diagrams and missing media\n\n* Add mermaid support\n\n* Updated to match latest docx documentation\n\n* Cleaned up headers on the HUTRR docs\n\n---------\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\nCo-authored-by: pgweber <pgweber.mail@gmail.com>",
          "timestamp": "2026-09-15T20:48:30-07:00",
          "tree_id": "2d76fd3696bcee2fd50954d84f24816b278609f5",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/f4758e3d30a774b94df3b7b0028f83841fc9c217"
        },
        "date": 1789530601649,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 54.71,
            "unit": "KiB",
            "extra": "RAM Size: 5.10 KiB\nDependency Count: 319\nVersion: rustc 1.98.1 (48a229cea 2026-09-01)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dymk@users.noreply.github.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7eaab28bd394159c0510e8c86e5d2d767d3d7a2f",
          "message": "Clarify TimeAlarm relay and ACPI contracts (#47)\n\n* Clarify TimeAlarm relay command contract\n\nDocument the existing nine-command mapping, setter status, timestamp padding compatibility, and relevant FF-A sample offsets without adding wake or notification integration.\n\nAssisted-by: GitHub Copilot:gpt-6-astra\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* Align examples with ACPI method semantics\n\nDistinguish method-specific failure values from relay status, return a timestamp buffer, and declare the required arguments. Document existing timestamp decoder compatibility restrictions.\n\nAssisted-by: GitHub Copilot:gpt-6-astra\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* Distinguish getter failure layers\n\nClarify that SP response sentinels differ from the ACPI examples fallback policy when FF-A delivery fails or is unavailable.\n\nAssisted-by: GitHub Copilot:gpt-6-astra\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Felipe Balbi <felipe.balbi@microsoft.com>\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>",
          "timestamp": "2026-09-24T11:52:56-07:00",
          "tree_id": "74e877d596230624d1692622a9f252a8d01307fb",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/7eaab28bd394159c0510e8c86e5d2d767d3d7a2f"
        },
        "date": 1790276057772,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 54.71,
            "unit": "KiB",
            "extra": "RAM Size: 5.10 KiB\nDependency Count: 319\nVersion: rustc 1.98.1 (48a229cea 2026-09-01)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "458962af336dd297f207b40689b6dafcc1011059",
          "message": "dev-qemu: Incorporate HID time-alarm (#53)",
          "timestamp": "2026-10-09T11:57:59-07:00",
          "tree_id": "24d089ab458401bac9cc2b90ad40e3c8e3fe2b1e",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/458962af336dd297f207b40689b6dafcc1011059"
        },
        "date": 1791572359930,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 55.37,
            "unit": "KiB",
            "extra": "RAM Size: 5.10 KiB\nDependency Count: 325\nVersion: rustc 1.99.0 (b940084d7 2026-09-28)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dymk@users.noreply.github.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2abf7b68c5c1985868a513bddb5c9ec5d47bf957",
          "message": "Select TimeAlarm source from emulated GPIO2 (#51)\n\n* Wire the QEMU TimeAlarm wake fixture\n\nConfigure an explicit AC or DC source before starting the timer runner\nand drive its latched wake level on GPIO1. Disable initial fixture alarms\nto keep startup idle-low and leave ordinary initialization unchanged.\n\nPreserve upstream's shared HID TimeAlarm and MCTP services and the\none-argument initializer. Pin the rebased library wake changes and retain\nthe HAL's zero-gap I2C transaction-boundary fix.\n\nAssisted-by: GitHub Copilot:gpt-6-astra\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* Select TimeAlarm source from emulated GPIO2\n\nRequire an initialized input before starting the runner and track source changes with GPIO level interrupts. Preserve default builds and the construction-time wake fixtures.\n\nAssisted-by: GitHub Copilot:gpt-6-astra\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Felipe Balbi <felipe.balbi@microsoft.com>\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>",
          "timestamp": "2026-10-20T11:41:12-07:00",
          "tree_id": "d893b4ff0bc98cd475bb2e8e8fec5aef1e278308",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/2abf7b68c5c1985868a513bddb5c9ec5d47bf957"
        },
        "date": 1792521773065,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 55.66,
            "unit": "KiB",
            "extra": "RAM Size: 5.11 KiB\nDependency Count: 325\nVersion: rustc 1.99.1 (58cf8f9c3 2026-10-13)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "matteotullo@microsoft.com",
            "name": "Matteo Tullo",
            "username": "tullom"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8329cda2cc777ff5da3ed1207adebfb942a7c568",
          "message": "feat(mock): Make second fuel gauge opt-in (#56)",
          "timestamp": "2026-11-10T13:28:59-08:00",
          "tree_id": "4072341ec2fdb4b846e4b82d884d3370c28afd77",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/8329cda2cc777ff5da3ed1207adebfb942a7c568"
        },
        "date": 1794346224305,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 55.73,
            "unit": "KiB",
            "extra": "RAM Size: 4.71 KiB\nDependency Count: 325\nVersion: rustc 1.99.1 (58cf8f9c3 2026-10-13)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "matteotullo@microsoft.com",
            "name": "Matteo Tullo",
            "username": "tullom"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "237a7b85f588b9809c0e8d873dea7b4c6b32c3a4",
          "message": "chore(deps): update embedded-services (#57)\n\nUpdate battery registration with power-policy routing.\n\nShare TimeAlarm wake config and GPIO handling so other platforms\ncan reuse the logic without depending on QEMU's HAL.",
          "timestamp": "2026-11-10T15:48:46-07:00",
          "tree_id": "aa3d670eaa0c460093b03d3d5dbc1250f59ac535",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/237a7b85f588b9809c0e8d873dea7b4c6b32c3a4"
        },
        "date": 1794350988178,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 56.02,
            "unit": "KiB",
            "extra": "RAM Size: 4.73 KiB\nDependency Count: 328\nVersion: rustc 1.99.1 (58cf8f9c3 2026-10-13)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "matteotullo@microsoft.com",
            "name": "Matteo Tullo",
            "username": "tullom"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "89f75c2e83020540dfb19440a502547f6558ab43",
          "message": "feat(mock): Drive battery _PSR from power policy (#58)\n\nAdd a mock power policy so battery _PSR follows a mock wall adapter,\nplugged in and out by GPIO2 on dev-qemu. Bump QEMU to latest qemu-builder hash for\nGPIO2 and let qemu-ec.sh set it up for time-alarm-power-input builds.\n\nAssisted-by: GitHub Copilot:claude-opus-5.5",
          "timestamp": "2026-11-13T12:33:27-08:00",
          "tree_id": "465639c224cbcc33209bf3b234baf15cbcde276c",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/89f75c2e83020540dfb19440a502547f6558ab43"
        },
        "date": 1794602084152,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 71.32,
            "unit": "KiB",
            "extra": "RAM Size: 5.59 KiB\nDependency Count: 337\nVersion: rustc 1.100.0 (0ef1bc386 2026-11-09)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fd17955956fc0ed709ebbe18998a68b75e6fec94",
          "message": "Add dev-zephyr platform (#64)",
          "timestamp": "2026-12-18T08:07:04-08:00",
          "tree_id": "19b26ac1a7b63c31fe56b35e0dfee2307e63b246",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/fd17955956fc0ed709ebbe18998a68b75e6fec94"
        },
        "date": 1797610124109,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 71.32,
            "unit": "KiB",
            "extra": "RAM Size: 5.59 KiB\nDependency Count: 337\nVersion: rustc 1.100.1 (20ddd0171 2026-11-25)"
          }
        ]
      }
    ],
    "dev-imxrt": [
      {
        "commit": {
          "author": {
            "email": "tcdknutson@gmail.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "committer": {
            "email": "tcdknutson@gmail.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "distinct": true,
          "id": "f80d37ffcc859aa77e0f70cbe2081eb7cccb9cb1",
          "message": "benchmark: push gh-pages with GITHUB_TOKEN instead of deploy key\n\nThe upstream workflow expects a DEPLOY_KEY secret for SSH auth; that\nsecret doesn't exist in this repo, so actions/checkout silently falls\nback to HTTPS + the ephemeral GITHUB_TOKEN extraheader. The explicit\n`-c http.https://github.com/.extraheader=` on the manual push then\nclears that token, leaving the push with no credentials:\n\n  fatal: could not read Username for 'https://github.com':\n    No such device or address\n\nThe job already declares `permissions: contents: write`, so\nGITHUB_TOKEN has enough scope to push benchmark data to gh-pages.\nDrop the ssh-key argument from checkout and let the default auth\nflow the benchmark action sets up survive into the push step.\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>",
          "timestamp": "2026-04-16T15:50:22-07:00",
          "tree_id": "00b4247c962001a0bd26e47036905a4599ec39af",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/f80d37ffcc859aa77e0f70cbe2081eb7cccb9cb1"
        },
        "date": 1776380803229,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 81.91,
            "unit": "KiB",
            "extra": "RAM Size: 10.62 KiB\nDependency Count: 378\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dymk@users.noreply.github.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4eb2158253ef1bc4dcfa46ed749aca164ab6de07",
          "message": "chore: initialize cargo-vet (#3)\n\n* chore: initialize cargo-vet\n\nInitialize cargo-vet for each of the 3 platform crates (dev-imxrt,\ndev-npcx, dev-qemu). Each platform has its own supply-chain/ store\nwith audits.toml, config.toml, and imports.lock — matching cargo-vet's\nper-workspace design (each platform has its own Cargo.lock and dep\ngraph, so a shared store would not satisfy cargo-vet's policy\nvalidation).\n\nProcess documentation lives at docs/supply-chain.md (single shared\ncopy at repo root rather than duplicated into each store).\n\nImports the OpenDevicePartnership, bytecode-alliance, google, and\nmozilla audit sources, mirroring the embedded-services pattern.\n\nAdds two CI workflows:\n- cargo-vet.yml: matrix per platform, runs 'cargo vet --locked' from\n  each platform/<dev-*>/ directory.\n- cargo-vet-pr-comment.yml: workflow_run-triggered, downloads the\n  per-platform pr-* artifacts via merge-multiple, posts the audit\n  questionnaire on failure and updates to a success message on pass.\n\nAll 3 platforms pass 'cargo vet --locked'.\n\n* chore(cargo-vet): apply review feedback\n\n- pin rust toolchain via dtolnay/rust-toolchain\n- pass --locked to cargo install cargo-vet\n- skip pr-comment job on cancelled upstream runs\n- link docs/supply-chain.md at workflow_run head_sha (works on open PRs)\n- 'Github' -> 'GitHub'",
          "timestamp": "2026-04-21T09:36:46-05:00",
          "tree_id": "d9e241e6676d3f1f9e7f999c3ad3b6a88d4095fb",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/4eb2158253ef1bc4dcfa46ed749aca164ab6de07"
        },
        "date": 1776782392769,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 81.79,
            "unit": "KiB",
            "extra": "RAM Size: 10.62 KiB\nDependency Count: 378\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "43c220b30d49f9bab9f2da8b72a5ccfa0a5c3aad",
          "message": "platform-common: Downgrade embedded-mcu-hal (#4)",
          "timestamp": "2026-04-21T11:05:13-05:00",
          "tree_id": "51cd7477d05c3b0e4b2afb8ee7b311d7c745744b",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/43c220b30d49f9bab9f2da8b72a5ccfa0a5c3aad"
        },
        "date": 1776787702996,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 81.79,
            "unit": "KiB",
            "extra": "RAM Size: 10.62 KiB\nDependency Count: 378\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1733a4007743ca2b6cc9144c1f0f81ebdb2818ec",
          "message": "Add platform-common to clippy CI job (#5)",
          "timestamp": "2026-04-21T12:18:54-05:00",
          "tree_id": "4b3cc9dc3d9d00003e1bc30ab4332d882c3d8d1c",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/1733a4007743ca2b6cc9144c1f0f81ebdb2818ec"
        },
        "date": 1776792059730,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 81.79,
            "unit": "KiB",
            "extra": "RAM Size: 10.62 KiB\nDependency Count: 378\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0f515a4ab25809d15b4df5fe9705ebf71a7e8e6c",
          "message": "dev-qemu: Update to use async UART (#9)\n\nJust finished adding async support to the embassy qemu riscv HAL: https://github.com/kurtjd/qemu-riscv-rs/pull/1\n\nSo this updates the `dev-qemu` platform to use it, which resolves the task starvation issue. I'm not sure if QEMU exposes the hardware flow control interface externally so had to go with a buffered UART approach to prevent the 16 byte RX FIFO from being overrun.\n\nResolves #7",
          "timestamp": "2026-04-23T15:35:30-07:00",
          "tree_id": "8ee276ef1b936020472f81919ed9fe3d8b0abf9b",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/0f515a4ab25809d15b4df5fe9705ebf71a7e8e6c"
        },
        "date": 1776983858704,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 81.79,
            "unit": "KiB",
            "extra": "RAM Size: 10.62 KiB\nDependency Count: 378\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45800072+williampMSFT@users.noreply.github.com",
            "name": "Billy Price",
            "username": "williampMSFT"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "78c2e985c5faba85cc4d6e13d915b809f5087859",
          "message": "Uptake embedded-services commit 01bc3655 #8\n\nThis change updates the version of embedded-services to commit 01bc3655b3afe01f7d8c92ed855f7befad571e52.\nThere are a number of changes associated with this version of embedded-services:\n- Updates to embassy transitive dependencies:\n  - embassy-executor bumped to v0.10.0\n    - changed task creation slightly due to removal of spawner.must_spawn()\n    - platform features renamed from 'arch-*' to 'platform-*'\n  - embassy-sync updated to v0.8.0\n  - embedded-mcu-hal updated from git to crates.io v0.2.0\n    - new version renamed several types and functions for nvram and clocks\n- Updates to embedded-services itself\n  - thermal, battery, and time-alarm services split interface into traits\n  - thermal, battery, and time-alarm services split relay handling into a separate object\n  - thermal, battery, and time-alarm services moved to uniform-init spawning\n  - thermal service interface reworked substantially to support interface changes\n  - thermal and battery services moved to be generic over some hardware-specific types\n    - required moving the OdpRelayHandler definition out of platform_common because the type needs to be different on different hardware",
          "timestamp": "2026-04-23T17:16:22-07:00",
          "tree_id": "41b6de49677d4aa0776c0ce57e13a6801724c9a0",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/78c2e985c5faba85cc4d6e13d915b809f5087859"
        },
        "date": 1776989897290,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 75.16,
            "unit": "KiB",
            "extra": "RAM Size: 9.53 KiB\nDependency Count: 377\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "29d4fe988c83f4502c47c572a1bd6509c1be0075",
          "message": "Ignore bare-metal in deny.toml (#11)",
          "timestamp": "2026-04-30T14:30:25-07:00",
          "tree_id": "7f8a8e68994beb214089bfb9ae49d8c53615e1d8",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/29d4fe988c83f4502c47c572a1bd6509c1be0075"
        },
        "date": 1777584756630,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 75.16,
            "unit": "KiB",
            "extra": "RAM Size: 9.53 KiB\nDependency Count: 377\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "139205137+jerrysxie@users.noreply.github.com",
            "name": "Jerry Xie",
            "username": "jerrysxie"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a4d75129297945d2bfc38d26413c6f78beef4593",
          "message": "Update LICENSE copyright and add AI attribution instructions (#13)\n\n* Update LICENSE copyright and add AI attribution instructions\n\n* Consolidate copilot-instructions commit message section\n\nRemove duplicate commit message guidance and normalize heading\nlevels for Commit Messages, AI Attribution, and Formatting\nsections to ### (h3) for consistency with the rest of the file.",
          "timestamp": "2026-05-06T15:35:02-07:00",
          "tree_id": "48c9ca3e0f5978e2274e987ea5e4ba46ca3be5d7",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/a4d75129297945d2bfc38d26413c6f78beef4593"
        },
        "date": 1778107035187,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 75.16,
            "unit": "KiB",
            "extra": "RAM Size: 9.53 KiB\nDependency Count: 377\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "matteotullo@microsoft.com",
            "name": "Matteo Tullo",
            "username": "tullom"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "028f621c94898a6d7ad4a365e9d53630e49691be",
          "message": "Initialize dev-mcxa platform (#12)\n\n* Initialize dev-mcxa platform\n\n- Add Cargo.toml for the dev-mcxa platform with dependencies for cortex-m, defmt, and embassy.\n- Create build.rs to manage memory.x file for linker.\n- Add VSCode workspace configuration for the dev-mcxa project.\n- Implement Board struct for UART communication using embassy-mcxa.\n- Create main.rs to initialize the platform and spawn UART service task.\n- Implement UartAdapter to bridge embedded-io-async traits for UART communication.\n\n* add workflows\n\n* Address review comments\n\n- Updated embassy dependencies in Cargo.toml to pin to a specific git hash.\n- Increased RAM size in memory.x from 128K to 244K.\n- Refactored UART to use BBQ with DMA support.\n- Added clocks.rs for clock configuration management.\n- Adjusted main.rs to utilize the new clock configuration.\n\n* Init cargo-vet\n\n* Fix silent linker failures\n\n* Fold dev-mcxa into shared tooling and lints\n\nNow that dev-mcxa builds cleanly, treat it like the other dev-*\ntargets across CI and docs.\n\n- Add dev-mcxa to scripts/check-all.sh and mention it in README.md\n  and docs/supply-chain.md\n- Enable the standard deny lints and bump to edition 2024\n- Alias embedded-io{,-async} 0.6 and 0.7 as distinct packages and\n  switch the LPUART adapter to the 0.6 traits required by\n  uart-service\n- Drop the 3 s startup delay and tidy clocks.rs imports\n\n* cargo vet: import more audits and prune exemptions\n\n* Update README and supply-chain documentation; fix memory.x comments for clarity\n\n---------\n\nCo-authored-by: Matteo Tullo <tullom@mcmaster.ca>\nCo-authored-by: Jerry Xie <139205137+jerrysxie@users.noreply.github.com>\nCo-authored-by: Jerry Xie <jerryxie@microsoft.com>",
          "timestamp": "2026-05-12T10:32:15-07:00",
          "tree_id": "30a772cefcf4020f1a1c84ca659c0d64a4675503",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/028f621c94898a6d7ad4a365e9d53630e49691be"
        },
        "date": 1778607266753,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 75.16,
            "unit": "KiB",
            "extra": "RAM Size: 9.53 KiB\nDependency Count: 377\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ef14be12c8129f98ee8335164548eed4d36aa30c",
          "message": "dev-qemu: Add integration test to CI (#14)\n\n* dev-qemu: Add integration test to CI\n\nAssisted-by: GitHub Copilot:claude-opus-4.6\nSigned-off-by: Kurtis Dinelle <kdinelle@microsoft.com>\n\n* dev-qemu: Address Copilot's suggestion\n\nAssisted-by: GitHub Copilot:claude-opus-4.6\nSigned-off-by: Kurtis Dinelle <kdinelle@microsoft.com>\n\n* dev-qemu: Install libudev-dev in job\n\nAssisted-by: GitHub Copilot:claude-opus-4.6\nSigned-off-by: Kurtis Dinelle <kdinelle@microsoft.com>\n\n* Add timeout/polling\n\n---------\n\nSigned-off-by: Kurtis Dinelle <kdinelle@microsoft.com>\nCo-authored-by: Jerry Xie <139205137+jerrysxie@users.noreply.github.com>",
          "timestamp": "2026-05-13T09:52:54-07:00",
          "tree_id": "cc706e846dddb0ee9b8d27900a2fd90d9c0bb78a",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/ef14be12c8129f98ee8335164548eed4d36aa30c"
        },
        "date": 1778691315149,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 75.16,
            "unit": "KiB",
            "extra": "RAM Size: 9.53 KiB\nDependency Count: 377\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "matteotullo@microsoft.com",
            "name": "Matteo Tullo",
            "username": "tullom"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "186d487c74725951059c5e73035036f06074a324",
          "message": "Fix UART mapping in dev-mcxa platform to use LPUART2 instead of LPUART3 (#17)",
          "timestamp": "2026-05-14T13:59:36-07:00",
          "tree_id": "23d5ec17b1f84c90a4ab33121bbdd98074b184a5",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/186d487c74725951059c5e73035036f06074a324"
        },
        "date": 1778792494671,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 75.16,
            "unit": "KiB",
            "extra": "RAM Size: 9.53 KiB\nDependency Count: 377\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0cde32f7405ea47765a0a716ca5f89a3d1863bb4",
          "message": "Update embedded-services + hals (#16)\n\n* Update embedded-services + hals\n\n* Remove unused embedded-io-async dep\n\n* Add cargo-vet audits and refresh imports for updated embassy dependencies\n\nAssisted-by: copilot-cli:claude-opus-4.6 cargo-vet",
          "timestamp": "2026-05-15T08:42:28-07:00",
          "tree_id": "662a01f3fd89ebdd38fc6bbf0b0a74aeac7777f5",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/0cde32f7405ea47765a0a716ca5f89a3d1863bb4"
        },
        "date": 1778859875200,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 75.24,
            "unit": "KiB",
            "extra": "RAM Size: 9.53 KiB\nDependency Count: 330\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dymk@users.noreply.github.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d3ae374f519792cd24f68127bd9eedae2e688483",
          "message": "Bump embedded-services, EC_TEST_CLI_REV, and embassy-time pins (#19)\n\n* Bump embedded-services, EC_TEST_CLI_REV, and embassy-time pins\n\nUpdate the embedded-services lockfile pins across all platforms to\npick up the v0.2.0 branch HEAD (f1f1e087), which includes:\n- PR #852: uart-service Service<R, M> generic over MctpMedium\n- PR #854: v0.2.0 mergeback (heapless 0.9.2, embassy-time 0.5.1)\n\nMigrate all platforms from the removed Service::new(relay) API to\nDefaultService::default_smbusespi(relay), which preserves the\nSmbusEspi wire format used by existing hardware platforms.\n\nBump EC_TEST_CLI_REV from e674ca93 to d705cd4f to pick up\nodp-platform-common PR #92, which adds SMBus PEC byte support to\nec-test-cli's serial transport — required by the post-#852\nSmbusEspiMedium.\n\nBump dev-npcx embassy-time pins from 0.5.0 to 0.5.1 and\nembassy-time-driver from 0.2.1 to 0.2.2, matching the transitive\nrequirements from the updated embedded-services.\n\nAssisted-by: GitHub Copilot CLI:claude-opus-4.6-1m-internal\n\n* Add cargo-vet exemptions for bumped dependencies\n\nAdd safe-to-deploy exemptions for crate versions pulled in by the\nembedded-services v0.2.0 pin advancement. All are minor/patch version\nbumps of existing dependencies, except hashbrown 0.17.1 (new transitive\nfrom heapless 0.9).\n\nAssisted-by: GitHub Copilot CLI:claude-opus-4.6-1m-internal\n\n* Fix stale embassy-sync policy rev in dev-npcx cargo-vet config\n\nReplace the rev-pinned policy key for embassy-sync with a generic\n[policy.embassy-sync] entry (matching dev-imxrt's approach), and add\nan exemption for the new git rev. The old rev (c8715fc1) no longer\nmatches the lockfile (e9c32931) after the embedded-services bump.\n\nAssisted-by: GitHub Copilot CLI:claude-opus-4.6-1m-internal",
          "timestamp": "2026-05-20T22:34:59-05:00",
          "tree_id": "e1eaae3fb4dddfd9383ef1aba28f8c85eff9a65b",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/d3ae374f519792cd24f68127bd9eedae2e688483"
        },
        "date": 1779334627098,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 67.87,
            "unit": "KiB",
            "extra": "RAM Size: 9.53 KiB\nDependency Count: 328\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dymk@users.noreply.github.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f9f79d638da50f8b83ae030c3764aebd38c7004d",
          "message": "chore: migrate embedded-services pins from v0.2.0 to main (#23)\n\nUpdate all platform Cargo.toml files to reference the main branch\nof embedded-services instead of v0.2.0. The APIs are identical since\nPR #852 was merged to both branches, so no code changes are needed.\n\nThis ensures consistent trait resolution across all platforms and\nprepares for upcoming features that target the main branch.",
          "timestamp": "2026-05-26T11:33:34-07:00",
          "tree_id": "0c49c2f3cd3e8ab1dc26c62e7108505bc1be9b77",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/f9f79d638da50f8b83ae030c3764aebd38c7004d"
        },
        "date": 1779820545920,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 67.87,
            "unit": "KiB",
            "extra": "RAM Size: 9.53 KiB\nDependency Count: 329\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "blakejackson312006@gmail.com",
            "name": "Blake Jackson",
            "username": "bjackson312006"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "95d998c2b5f563f5b1899870ac93517c83ff1a9a",
          "message": "Dev Platform for MEC1723 (#25)\n\n* basic setup\n\n* board.rs updated\n\n* compiled successfully\n\n* fixed comments in memory.x\n\n* updated config.toml\n\n* j-link issue\n\n* rtt works\n\n* no more uart error\n\n* buffered uart\n\n* rebase\n\n* update embassy-microchip fork and turn off [TRACE] logs\n\n* removed custom yaml, adjusted memory.x and link_ram.x to be consistent with the embassy example\n\n* renamed to dev-mec, changed Cargo.toml dependency branches\n\n* update deleted files on gh?\n\n* updated embedded-services to main",
          "timestamp": "2026-05-27T10:09:56-07:00",
          "tree_id": "d184055b8f2b4821faedef36f3e6c2385e9bf5e8",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/95d998c2b5f563f5b1899870ac93517c83ff1a9a"
        },
        "date": 1779901923761,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 67.87,
            "unit": "KiB",
            "extra": "RAM Size: 9.53 KiB\nDependency Count: 329\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "felipe.balbi@microsoft.com",
            "name": "Felipe Balbi",
            "username": "felipebalbi"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d6fb3ce5d9ae52ca51d6ef7b87518c6c4cb3c809",
          "message": "docs: add AGENTS.md and model-selection guidance (#26)\n\n* Add AGENTS.md for AI coding agents\n\nDocument the operational workflow autonomous coding agents need to\n\nbe productive in this repository: per-platform build/lint/test\n\ncommands, the no-workspace-root layout, required tooling\n\n(flip-link, cargo-deny), CI mirror script, code conventions\n\n(static allocation, Embassy async, defmt, lint strictness), and the\n\ncommit/AI-attribution/push policy.\n\nComplements .github/copilot-instructions.md, which remains the deep\n\nreference for architecture and conventions.\n\nAssisted-by: GitHub Copilot:claude-opus-4.7\n\n* docs(AGENTS.md): add model selection & cost discipline section\n\nAdds guidance on choosing between premium and cheap models for code-assistant work, including escalation/de-escalation triggers, sub-agent routing defaults, /fleet rules, and session-hygiene tips. Keeps premium reasoning for genuinely hard problems and routes mechanical work to cheaper models.\n\nAssisted-by: GitHub Copilot:claude-opus-4.7\n\n---------\n\nCo-authored-by: Kurtis Dinelle <kdinelle@microsoft.com>",
          "timestamp": "2026-05-28T14:15:50-07:00",
          "tree_id": "3706678d5b083a2b96f703e53cc322fda2233fb9",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/d6fb3ce5d9ae52ca51d6ef7b87518c6c4cb3c809"
        },
        "date": 1780003073658,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 67.87,
            "unit": "KiB",
            "extra": "RAM Size: 9.53 KiB\nDependency Count: 329\nVersion: rustc 1.96.0 (ac68faa20 2026-05-25)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8705e326ecb29e4074feaa73542245b2df716c99",
          "message": "dev-qemu: Update HAL and use custom QEMU (#28)\n\n* dev-qemu: Update HAL and use custom QEMU\n\n* Replace 'virt' with 'ec'",
          "timestamp": "2026-06-18T14:50:24-07:00",
          "tree_id": "76cad2ba1ca1e9b1c062a1eef1466a28d6cf86d2",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/8705e326ecb29e4074feaa73542245b2df716c99"
        },
        "date": 1781819545115,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 67.87,
            "unit": "KiB",
            "extra": "RAM Size: 9.53 KiB\nDependency Count: 329\nVersion: rustc 1.96.0 (ac68faa20 2026-05-25)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "41ef81a0248408ea7aaa8b1fb8de97c2074df7a6",
          "message": "dev-qemu: Add minimal tasks for completing HID handshake (#31)",
          "timestamp": "2026-06-26T13:37:08-07:00",
          "tree_id": "15f86488a49922cfd5f0838bbffe7f3b184957c5",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/41ef81a0248408ea7aaa8b1fb8de97c2074df7a6"
        },
        "date": 1782506347479,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 67.87,
            "unit": "KiB",
            "extra": "RAM Size: 9.53 KiB\nDependency Count: 329\nVersion: rustc 1.96.0 (ac68faa20 2026-05-25)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dymk@users.noreply.github.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "73b0db1a017cc9148666a4ef536f179794da6f9d",
          "message": "Modernize EC to embedded-services main (#33)\n\nBump the embedded-services git pin off the stale 62d4ea9 onto current\nmain (6d7dbbf, which carries the new default_mctp_serial constructor),\nporting the shared mock to the new battery Registration model and the\nnew spawn_service! init-closure form.\n\nplatform-common/src/mock:\n- battery.rs: rewrite to the fuel-gauge Registration model. The OEM\n  owns a Mutex<GlobalRawMutex, MockFuelGauge> and drives it directly;\n  the service is bs::Service::new(ArrayRegistration{..}). Replaces the\n  removed Device / MockBattery / execute_event API.\n- thermal.rs: wrap the sensor and fan spawn_service! args in the new\n  |resources| Service::new(resources, InitParams{..}) closures.\n- time_alarm.rs: switch to the positional tas::Service::new closure.\n- mod.rs: update the relay-handler battery type argument.\n\nBump all five platform locks (dev-mec was at 5cc395f1) and add\ncrc / crc-catalog / embedded-mcu-hal 0.3.0 cargo-vet exemptions to the\nfour CI platforms (dev-mec has no supply-chain store). No per-platform\ncode changes: every platform consumes platform_common::mock only.\n\ndev-qemu unifies embedded-mcu-hal on crates.io: time-alarm-service\n(from embedded-services main), embassy-qemu-riscv, and dev-qemu's own\nHID dep all use the crates.io 0.3.0 rather than mixing crates.io and\ngit sources of the identical crate, which collide on defmt's derive\nsymbols under LTO (surfaces only in the release build, not cargo check).\n\nUnblocks dropping the F1.1 fork [patch] override.\n\nAssisted-by: GitHub Copilot:claude-opus-4.8",
          "timestamp": "2026-06-29T12:04:54-07:00",
          "tree_id": "faa8eac9b7845c050e64a55529048dbc047da0db",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/73b0db1a017cc9148666a4ef536f179794da6f9d"
        },
        "date": 1782760020246,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 57.25,
            "unit": "KiB",
            "extra": "RAM Size: 8.24 KiB\nDependency Count: 335\nVersion: rustc 1.96.0 (ac68faa20 2026-05-25)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dymk@users.noreply.github.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ed17ddeb3c3150ce87ad8e3b8a2d96a12b414352",
          "message": "Switch all platforms to the MctpSerial uart-service (#36)\n\nEvery platform drove its uart-service through\n`DefaultService::default_smbusespi` (SMBus/eSPI framing). Switch all\nfive to `MctpSerialService::default_mctp_serial` so the EC link speaks\nDSP0253 serial (`MctpSerialMedium`) — the same framing the rest of the\nstack now uses — and retire the SMBus/eSPI path.\n\n`ec-test-cli` was updated to speak DSP0253 in odp-platform-common; bump\n`EC_TEST_CLI_REV` to that revision so the dev-qemu integration test\nexercises the unified wire format end to end.\n\nAssisted-by: GitHub Copilot:claude-opus-4.8",
          "timestamp": "2026-07-02T13:37:35-07:00",
          "tree_id": "b3ac045ad9b9b39b4e27e1b0746a4d2309b54a57",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/ed17ddeb3c3150ce87ad8e3b8a2d96a12b414352"
        },
        "date": 1783024776799,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 58.91,
            "unit": "KiB",
            "extra": "RAM Size: 8.24 KiB\nDependency Count: 335\nVersion: rustc 1.96.1 (31fca3adb 2026-06-26)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dymk@users.noreply.github.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f8c4f3bb014359991d93ec902c2c1359ab1aada2",
          "message": "Add second mock battery (#37)\n\n* Add second mock battery\n\nRegister a distinct 2S fuel gauge as battery 1 so integration tests can verify that callers select a battery by ID.\n\nAssisted-by: GitHub Copilot:gpt-5.6-sol\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\nCopilot-Session: a3539bc8-3a1f-44b3-ba4a-c171a7822595\n\n* Identify mock battery logs\n\nInclude each registered battery ID in update and recovery errors so failures from the two mock gauges are distinguishable.\n\nAssisted-by: GitHub Copilot:gpt-5.6-sol\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\nCopilot-Session: a3539bc8-3a1f-44b3-ba4a-c171a7822595\n\n* Format mock battery logging\n\nApply the platform-common rustfmt layout required by its standalone CI formatting job.\n\nAssisted-by: GitHub Copilot:gpt-5.6-sol\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\nCopilot-Session: a3539bc8-3a1f-44b3-ba4a-c171a7822595\n\n---------\n\nCopilot-Session: a3539bc8-3a1f-44b3-ba4a-c171a7822595",
          "timestamp": "2026-07-29T11:21:02-07:00",
          "tree_id": "f23ba6b2e9040233ad2bbe2d6103c417e8552ba8",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/f8c4f3bb014359991d93ec902c2c1359ab1aada2"
        },
        "date": 1785349383835,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 58.57,
            "unit": "KiB",
            "extra": "RAM Size: 8.62 KiB\nDependency Count: 335\nVersion: rustc 1.97.1 (8bab26f4f 2026-07-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "philweber@microsoft.com",
            "name": "philgweber",
            "username": "philgweber"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a018ff0ca21ac95c84b3d3559bda0d11962a0344",
          "message": "Add project documentation mdBook (#39)\n\n* Add project documentation mdBook\n\nCreate a project-owned mdBook per RFC 0044 and migrate the EC\ninterface specification from the centralized documentation repository.\nAdd local build guidance and GitHub Pages publishing.\n\nAssisted-by: GitHub Copilot:gpt-5.6-sol\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* Fix documentation review typos\n\nCorrect the spelling, code identifier, and Markdown fence issues found during review so the imported documentation renders and reads correctly.\n\nAssisted-by: GitHub Copilot:gpt-5.6-sol\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>",
          "timestamp": "2026-08-20T13:22:01-07:00",
          "tree_id": "b1f370cb03268dec78b94d87a580f6abed52f8e8",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/a018ff0ca21ac95c84b3d3559bda0d11962a0344"
        },
        "date": 1787257461866,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 58.55,
            "unit": "KiB",
            "extra": "RAM Size: 8.62 KiB\nDependency Count: 335\nVersion: rustc 1.98.0 (88d9e12ae 2026-08-18)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "139205137+jerrysxie@users.noreply.github.com",
            "name": "Jerry Xie",
            "username": "jerrysxie"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "49bce1239bd736e4af4858259ab6f776a9619a75",
          "message": "docs: add Secure EC overview (#40)\n\n* docs: add Secure EC overview\n\nDocument the project's goals, architecture, security direction, and\nkey repositories in the mdBook. Link the overview from the README and\nfix existing Markdown lint issues.\n\nAssisted-by: GitHub Copilot:gpt-5.3-codex\n\n* docs: address Secure EC review feedback\n\nClarify that security features are planned and improve the overview's\narchitecture, virtual platform, and grammar descriptions.\n\nAssisted-by: GitHub Copilot:gpt-5.3-codex",
          "timestamp": "2026-08-28T12:43:07-05:00",
          "tree_id": "654f9045ce595a83833b5f0afa9952d9f978f78a",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/49bce1239bd736e4af4858259ab6f776a9619a75"
        },
        "date": 1787939104097,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 58.55,
            "unit": "KiB",
            "extra": "RAM Size: 8.62 KiB\nDependency Count: 335\nVersion: rustc 1.98.0 (88d9e12ae 2026-08-18)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "77b14e71c516e3658c8ed565ef2f91bfcf9b119b",
          "message": "Add option for explicit UART socket (#44)",
          "timestamp": "2026-09-04T11:08:03-07:00",
          "tree_id": "1ba9e754d801f9aa8b33095010b38c778234bbed",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/77b14e71c516e3658c8ed565ef2f91bfcf9b119b"
        },
        "date": 1788545396118,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 58.5,
            "unit": "KiB",
            "extra": "RAM Size: 8.62 KiB\nDependency Count: 335\nVersion: rustc 1.98.1 (48a229cea 2026-09-01)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "philweber@microsoft.com",
            "name": "philgweber",
            "username": "philgweber"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c845fde29f9a7aa59c6fd4f31d6c854cc1c01e90",
          "message": "Restructured the EC spec to include HID (#41)\n\n* Restructured the EC spec to include HID\n\n* Address EC specification review feedback\n\nRepair the restructured mdBook navigation and local image links. Clean up the HID descriptor sources so they remain valid Waratah/TOML and correct the reviewed report types and documentation text.\n\nAssisted-by: GitHub Copilot:gpt-5.6-sol\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* Fix flow diagrams and missing media\n\n* Add mermaid support\n\n* Updated to match latest docx documentation\n\n---------\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\nCo-authored-by: pgweber <pgweber.mail@gmail.com>",
          "timestamp": "2026-09-15T20:32:25-07:00",
          "tree_id": "037ec76ea89c39dd1a9a9e6d89a3571f3bf10436",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/c845fde29f9a7aa59c6fd4f31d6c854cc1c01e90"
        },
        "date": 1789529648156,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 58.5,
            "unit": "KiB",
            "extra": "RAM Size: 8.62 KiB\nDependency Count: 335\nVersion: rustc 1.98.1 (48a229cea 2026-09-01)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "philweber@microsoft.com",
            "name": "philgweber",
            "username": "philgweber"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f4758e3d30a774b94df3b7b0028f83841fc9c217",
          "message": "Clean up HUTRR document headers (#45)\n\n* Restructured the EC spec to include HID\n\n* Address EC specification review feedback\n\nRepair the restructured mdBook navigation and local image links. Clean up the HID descriptor sources so they remain valid Waratah/TOML and correct the reviewed report types and documentation text.\n\nAssisted-by: GitHub Copilot:gpt-5.6-sol\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* Fix flow diagrams and missing media\n\n* Add mermaid support\n\n* Updated to match latest docx documentation\n\n* Cleaned up headers on the HUTRR docs\n\n---------\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\nCo-authored-by: pgweber <pgweber.mail@gmail.com>",
          "timestamp": "2026-09-15T20:48:30-07:00",
          "tree_id": "2d76fd3696bcee2fd50954d84f24816b278609f5",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/f4758e3d30a774b94df3b7b0028f83841fc9c217"
        },
        "date": 1789530642792,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 58.5,
            "unit": "KiB",
            "extra": "RAM Size: 8.62 KiB\nDependency Count: 335\nVersion: rustc 1.98.1 (48a229cea 2026-09-01)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dymk@users.noreply.github.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7eaab28bd394159c0510e8c86e5d2d767d3d7a2f",
          "message": "Clarify TimeAlarm relay and ACPI contracts (#47)\n\n* Clarify TimeAlarm relay command contract\n\nDocument the existing nine-command mapping, setter status, timestamp padding compatibility, and relevant FF-A sample offsets without adding wake or notification integration.\n\nAssisted-by: GitHub Copilot:gpt-6-astra\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* Align examples with ACPI method semantics\n\nDistinguish method-specific failure values from relay status, return a timestamp buffer, and declare the required arguments. Document existing timestamp decoder compatibility restrictions.\n\nAssisted-by: GitHub Copilot:gpt-6-astra\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* Distinguish getter failure layers\n\nClarify that SP response sentinels differ from the ACPI examples fallback policy when FF-A delivery fails or is unavailable.\n\nAssisted-by: GitHub Copilot:gpt-6-astra\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Felipe Balbi <felipe.balbi@microsoft.com>\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>",
          "timestamp": "2026-09-24T11:52:56-07:00",
          "tree_id": "74e877d596230624d1692622a9f252a8d01307fb",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/7eaab28bd394159c0510e8c86e5d2d767d3d7a2f"
        },
        "date": 1790276092707,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 58.5,
            "unit": "KiB",
            "extra": "RAM Size: 8.62 KiB\nDependency Count: 335\nVersion: rustc 1.98.1 (48a229cea 2026-09-01)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "458962af336dd297f207b40689b6dafcc1011059",
          "message": "dev-qemu: Incorporate HID time-alarm (#53)",
          "timestamp": "2026-10-09T11:57:59-07:00",
          "tree_id": "24d089ab458401bac9cc2b90ad40e3c8e3fe2b1e",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/458962af336dd297f207b40689b6dafcc1011059"
        },
        "date": 1791572408868,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 59.14,
            "unit": "KiB",
            "extra": "RAM Size: 8.61 KiB\nDependency Count: 341\nVersion: rustc 1.99.0 (b940084d7 2026-09-28)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dymk@users.noreply.github.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2abf7b68c5c1985868a513bddb5c9ec5d47bf957",
          "message": "Select TimeAlarm source from emulated GPIO2 (#51)\n\n* Wire the QEMU TimeAlarm wake fixture\n\nConfigure an explicit AC or DC source before starting the timer runner\nand drive its latched wake level on GPIO1. Disable initial fixture alarms\nto keep startup idle-low and leave ordinary initialization unchanged.\n\nPreserve upstream's shared HID TimeAlarm and MCTP services and the\none-argument initializer. Pin the rebased library wake changes and retain\nthe HAL's zero-gap I2C transaction-boundary fix.\n\nAssisted-by: GitHub Copilot:gpt-6-astra\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* Select TimeAlarm source from emulated GPIO2\n\nRequire an initialized input before starting the runner and track source changes with GPIO level interrupts. Preserve default builds and the construction-time wake fixtures.\n\nAssisted-by: GitHub Copilot:gpt-6-astra\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Felipe Balbi <felipe.balbi@microsoft.com>\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>",
          "timestamp": "2026-10-20T11:41:12-07:00",
          "tree_id": "d893b4ff0bc98cd475bb2e8e8fec5aef1e278308",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/2abf7b68c5c1985868a513bddb5c9ec5d47bf957"
        },
        "date": 1792521794807,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 59.41,
            "unit": "KiB",
            "extra": "RAM Size: 8.61 KiB\nDependency Count: 341\nVersion: rustc 1.99.1 (58cf8f9c3 2026-10-13)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "matteotullo@microsoft.com",
            "name": "Matteo Tullo",
            "username": "tullom"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8329cda2cc777ff5da3ed1207adebfb942a7c568",
          "message": "feat(mock): Make second fuel gauge opt-in (#56)",
          "timestamp": "2026-11-10T13:28:59-08:00",
          "tree_id": "4072341ec2fdb4b846e4b82d884d3370c28afd77",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/8329cda2cc777ff5da3ed1207adebfb942a7c568"
        },
        "date": 1794346271141,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 59.46,
            "unit": "KiB",
            "extra": "RAM Size: 8.23 KiB\nDependency Count: 341\nVersion: rustc 1.99.1 (58cf8f9c3 2026-10-13)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "matteotullo@microsoft.com",
            "name": "Matteo Tullo",
            "username": "tullom"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "237a7b85f588b9809c0e8d873dea7b4c6b32c3a4",
          "message": "chore(deps): update embedded-services (#57)\n\nUpdate battery registration with power-policy routing.\n\nShare TimeAlarm wake config and GPIO handling so other platforms\ncan reuse the logic without depending on QEMU's HAL.",
          "timestamp": "2026-11-10T15:48:46-07:00",
          "tree_id": "aa3d670eaa0c460093b03d3d5dbc1250f59ac535",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/237a7b85f588b9809c0e8d873dea7b4c6b32c3a4"
        },
        "date": 1794351335204,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 59.73,
            "unit": "KiB",
            "extra": "RAM Size: 8.25 KiB\nDependency Count: 344\nVersion: rustc 1.99.1 (58cf8f9c3 2026-10-13)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "matteotullo@microsoft.com",
            "name": "Matteo Tullo",
            "username": "tullom"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "89f75c2e83020540dfb19440a502547f6558ab43",
          "message": "feat(mock): Drive battery _PSR from power policy (#58)\n\nAdd a mock power policy so battery _PSR follows a mock wall adapter,\nplugged in and out by GPIO2 on dev-qemu. Bump QEMU to latest qemu-builder hash for\nGPIO2 and let qemu-ec.sh set it up for time-alarm-power-input builds.\n\nAssisted-by: GitHub Copilot:claude-opus-5.5",
          "timestamp": "2026-11-13T12:33:27-08:00",
          "tree_id": "465639c224cbcc33209bf3b234baf15cbcde276c",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/89f75c2e83020540dfb19440a502547f6558ab43"
        },
        "date": 1794602128425,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 74.91,
            "unit": "KiB",
            "extra": "RAM Size: 9.11 KiB\nDependency Count: 353\nVersion: rustc 1.100.0 (0ef1bc386 2026-11-09)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fd17955956fc0ed709ebbe18998a68b75e6fec94",
          "message": "Add dev-zephyr platform (#64)",
          "timestamp": "2026-12-18T08:07:04-08:00",
          "tree_id": "19b26ac1a7b63c31fe56b35e0dfee2307e63b246",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/fd17955956fc0ed709ebbe18998a68b75e6fec94"
        },
        "date": 1797610128733,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 74.91,
            "unit": "KiB",
            "extra": "RAM Size: 9.11 KiB\nDependency Count: 353\nVersion: rustc 1.100.1 (20ddd0171 2026-11-25)"
          }
        ]
      }
    ],
    "dev-mcxa": [
      {
        "commit": {
          "author": {
            "email": "matteotullo@microsoft.com",
            "name": "Matteo Tullo",
            "username": "tullom"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "028f621c94898a6d7ad4a365e9d53630e49691be",
          "message": "Initialize dev-mcxa platform (#12)\n\n* Initialize dev-mcxa platform\n\n- Add Cargo.toml for the dev-mcxa platform with dependencies for cortex-m, defmt, and embassy.\n- Create build.rs to manage memory.x file for linker.\n- Add VSCode workspace configuration for the dev-mcxa project.\n- Implement Board struct for UART communication using embassy-mcxa.\n- Create main.rs to initialize the platform and spawn UART service task.\n- Implement UartAdapter to bridge embedded-io-async traits for UART communication.\n\n* add workflows\n\n* Address review comments\n\n- Updated embassy dependencies in Cargo.toml to pin to a specific git hash.\n- Increased RAM size in memory.x from 128K to 244K.\n- Refactored UART to use BBQ with DMA support.\n- Added clocks.rs for clock configuration management.\n- Adjusted main.rs to utilize the new clock configuration.\n\n* Init cargo-vet\n\n* Fix silent linker failures\n\n* Fold dev-mcxa into shared tooling and lints\n\nNow that dev-mcxa builds cleanly, treat it like the other dev-*\ntargets across CI and docs.\n\n- Add dev-mcxa to scripts/check-all.sh and mention it in README.md\n  and docs/supply-chain.md\n- Enable the standard deny lints and bump to edition 2024\n- Alias embedded-io{,-async} 0.6 and 0.7 as distinct packages and\n  switch the LPUART adapter to the 0.6 traits required by\n  uart-service\n- Drop the 3 s startup delay and tidy clocks.rs imports\n\n* cargo vet: import more audits and prune exemptions\n\n* Update README and supply-chain documentation; fix memory.x comments for clarity\n\n---------\n\nCo-authored-by: Matteo Tullo <tullom@mcmaster.ca>\nCo-authored-by: Jerry Xie <139205137+jerrysxie@users.noreply.github.com>\nCo-authored-by: Jerry Xie <jerryxie@microsoft.com>",
          "timestamp": "2026-05-12T10:32:15-07:00",
          "tree_id": "30a772cefcf4020f1a1c84ca659c0d64a4675503",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/028f621c94898a6d7ad4a365e9d53630e49691be"
        },
        "date": 1778607242438,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 80.38,
            "unit": "KiB",
            "extra": "RAM Size: 14.98 KiB\nDependency Count: 329\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ef14be12c8129f98ee8335164548eed4d36aa30c",
          "message": "dev-qemu: Add integration test to CI (#14)\n\n* dev-qemu: Add integration test to CI\n\nAssisted-by: GitHub Copilot:claude-opus-4.6\nSigned-off-by: Kurtis Dinelle <kdinelle@microsoft.com>\n\n* dev-qemu: Address Copilot's suggestion\n\nAssisted-by: GitHub Copilot:claude-opus-4.6\nSigned-off-by: Kurtis Dinelle <kdinelle@microsoft.com>\n\n* dev-qemu: Install libudev-dev in job\n\nAssisted-by: GitHub Copilot:claude-opus-4.6\nSigned-off-by: Kurtis Dinelle <kdinelle@microsoft.com>\n\n* Add timeout/polling\n\n---------\n\nSigned-off-by: Kurtis Dinelle <kdinelle@microsoft.com>\nCo-authored-by: Jerry Xie <139205137+jerrysxie@users.noreply.github.com>",
          "timestamp": "2026-05-13T09:52:54-07:00",
          "tree_id": "cc706e846dddb0ee9b8d27900a2fd90d9c0bb78a",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/ef14be12c8129f98ee8335164548eed4d36aa30c"
        },
        "date": 1778691278466,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 80.38,
            "unit": "KiB",
            "extra": "RAM Size: 14.98 KiB\nDependency Count: 329\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "matteotullo@microsoft.com",
            "name": "Matteo Tullo",
            "username": "tullom"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "186d487c74725951059c5e73035036f06074a324",
          "message": "Fix UART mapping in dev-mcxa platform to use LPUART2 instead of LPUART3 (#17)",
          "timestamp": "2026-05-14T13:59:36-07:00",
          "tree_id": "23d5ec17b1f84c90a4ab33121bbdd98074b184a5",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/186d487c74725951059c5e73035036f06074a324"
        },
        "date": 1778792483456,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 80.39,
            "unit": "KiB",
            "extra": "RAM Size: 14.98 KiB\nDependency Count: 329\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0cde32f7405ea47765a0a716ca5f89a3d1863bb4",
          "message": "Update embedded-services + hals (#16)\n\n* Update embedded-services + hals\n\n* Remove unused embedded-io-async dep\n\n* Add cargo-vet audits and refresh imports for updated embassy dependencies\n\nAssisted-by: copilot-cli:claude-opus-4.6 cargo-vet",
          "timestamp": "2026-05-15T08:42:28-07:00",
          "tree_id": "662a01f3fd89ebdd38fc6bbf0b0a74aeac7777f5",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/0cde32f7405ea47765a0a716ca5f89a3d1863bb4"
        },
        "date": 1778859840649,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 80.32,
            "unit": "KiB",
            "extra": "RAM Size: 14.98 KiB\nDependency Count: 329\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dymk@users.noreply.github.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d3ae374f519792cd24f68127bd9eedae2e688483",
          "message": "Bump embedded-services, EC_TEST_CLI_REV, and embassy-time pins (#19)\n\n* Bump embedded-services, EC_TEST_CLI_REV, and embassy-time pins\n\nUpdate the embedded-services lockfile pins across all platforms to\npick up the v0.2.0 branch HEAD (f1f1e087), which includes:\n- PR #852: uart-service Service<R, M> generic over MctpMedium\n- PR #854: v0.2.0 mergeback (heapless 0.9.2, embassy-time 0.5.1)\n\nMigrate all platforms from the removed Service::new(relay) API to\nDefaultService::default_smbusespi(relay), which preserves the\nSmbusEspi wire format used by existing hardware platforms.\n\nBump EC_TEST_CLI_REV from e674ca93 to d705cd4f to pick up\nodp-platform-common PR #92, which adds SMBus PEC byte support to\nec-test-cli's serial transport — required by the post-#852\nSmbusEspiMedium.\n\nBump dev-npcx embassy-time pins from 0.5.0 to 0.5.1 and\nembassy-time-driver from 0.2.1 to 0.2.2, matching the transitive\nrequirements from the updated embedded-services.\n\nAssisted-by: GitHub Copilot CLI:claude-opus-4.6-1m-internal\n\n* Add cargo-vet exemptions for bumped dependencies\n\nAdd safe-to-deploy exemptions for crate versions pulled in by the\nembedded-services v0.2.0 pin advancement. All are minor/patch version\nbumps of existing dependencies, except hashbrown 0.17.1 (new transitive\nfrom heapless 0.9).\n\nAssisted-by: GitHub Copilot CLI:claude-opus-4.6-1m-internal\n\n* Fix stale embassy-sync policy rev in dev-npcx cargo-vet config\n\nReplace the rev-pinned policy key for embassy-sync with a generic\n[policy.embassy-sync] entry (matching dev-imxrt's approach), and add\nan exemption for the new git rev. The old rev (c8715fc1) no longer\nmatches the lockfile (e9c32931) after the embedded-services bump.\n\nAssisted-by: GitHub Copilot CLI:claude-opus-4.6-1m-internal",
          "timestamp": "2026-05-20T22:34:59-05:00",
          "tree_id": "e1eaae3fb4dddfd9383ef1aba28f8c85eff9a65b",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/d3ae374f519792cd24f68127bd9eedae2e688483"
        },
        "date": 1779334591219,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 78.92,
            "unit": "KiB",
            "extra": "RAM Size: 14.99 KiB\nDependency Count: 327\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dymk@users.noreply.github.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f9f79d638da50f8b83ae030c3764aebd38c7004d",
          "message": "chore: migrate embedded-services pins from v0.2.0 to main (#23)\n\nUpdate all platform Cargo.toml files to reference the main branch\nof embedded-services instead of v0.2.0. The APIs are identical since\nPR #852 was merged to both branches, so no code changes are needed.\n\nThis ensures consistent trait resolution across all platforms and\nprepares for upcoming features that target the main branch.",
          "timestamp": "2026-05-26T11:33:34-07:00",
          "tree_id": "0c49c2f3cd3e8ab1dc26c62e7108505bc1be9b77",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/f9f79d638da50f8b83ae030c3764aebd38c7004d"
        },
        "date": 1779820514445,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 78.93,
            "unit": "KiB",
            "extra": "RAM Size: 14.99 KiB\nDependency Count: 328\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "blakejackson312006@gmail.com",
            "name": "Blake Jackson",
            "username": "bjackson312006"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "95d998c2b5f563f5b1899870ac93517c83ff1a9a",
          "message": "Dev Platform for MEC1723 (#25)\n\n* basic setup\n\n* board.rs updated\n\n* compiled successfully\n\n* fixed comments in memory.x\n\n* updated config.toml\n\n* j-link issue\n\n* rtt works\n\n* no more uart error\n\n* buffered uart\n\n* rebase\n\n* update embassy-microchip fork and turn off [TRACE] logs\n\n* removed custom yaml, adjusted memory.x and link_ram.x to be consistent with the embassy example\n\n* renamed to dev-mec, changed Cargo.toml dependency branches\n\n* update deleted files on gh?\n\n* updated embedded-services to main",
          "timestamp": "2026-05-27T10:09:56-07:00",
          "tree_id": "d184055b8f2b4821faedef36f3e6c2385e9bf5e8",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/95d998c2b5f563f5b1899870ac93517c83ff1a9a"
        },
        "date": 1779901890644,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 78.93,
            "unit": "KiB",
            "extra": "RAM Size: 14.99 KiB\nDependency Count: 328\nVersion: rustc 1.95.0 (59807616e 2026-04-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "felipe.balbi@microsoft.com",
            "name": "Felipe Balbi",
            "username": "felipebalbi"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d6fb3ce5d9ae52ca51d6ef7b87518c6c4cb3c809",
          "message": "docs: add AGENTS.md and model-selection guidance (#26)\n\n* Add AGENTS.md for AI coding agents\n\nDocument the operational workflow autonomous coding agents need to\n\nbe productive in this repository: per-platform build/lint/test\n\ncommands, the no-workspace-root layout, required tooling\n\n(flip-link, cargo-deny), CI mirror script, code conventions\n\n(static allocation, Embassy async, defmt, lint strictness), and the\n\ncommit/AI-attribution/push policy.\n\nComplements .github/copilot-instructions.md, which remains the deep\n\nreference for architecture and conventions.\n\nAssisted-by: GitHub Copilot:claude-opus-4.7\n\n* docs(AGENTS.md): add model selection & cost discipline section\n\nAdds guidance on choosing between premium and cheap models for code-assistant work, including escalation/de-escalation triggers, sub-agent routing defaults, /fleet rules, and session-hygiene tips. Keeps premium reasoning for genuinely hard problems and routes mechanical work to cheaper models.\n\nAssisted-by: GitHub Copilot:claude-opus-4.7\n\n---------\n\nCo-authored-by: Kurtis Dinelle <kdinelle@microsoft.com>",
          "timestamp": "2026-05-28T14:15:50-07:00",
          "tree_id": "3706678d5b083a2b96f703e53cc322fda2233fb9",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/d6fb3ce5d9ae52ca51d6ef7b87518c6c4cb3c809"
        },
        "date": 1780003047464,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 78.81,
            "unit": "KiB",
            "extra": "RAM Size: 14.99 KiB\nDependency Count: 328\nVersion: rustc 1.96.0 (ac68faa20 2026-05-25)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f311134a10c578cde1424906328b5b77ffd557e5",
          "message": "Add deny exception for proc-macro-error2 (#29)",
          "timestamp": "2026-06-15T15:18:20-07:00",
          "tree_id": "221aa1d6a7aeb6c1b09c52fc712bb25120a18f84",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/f311134a10c578cde1424906328b5b77ffd557e5"
        },
        "date": 1781562002958,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 78.81,
            "unit": "KiB",
            "extra": "RAM Size: 14.99 KiB\nDependency Count: 328\nVersion: rustc 1.96.0 (ac68faa20 2026-05-25)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8705e326ecb29e4074feaa73542245b2df716c99",
          "message": "dev-qemu: Update HAL and use custom QEMU (#28)\n\n* dev-qemu: Update HAL and use custom QEMU\n\n* Replace 'virt' with 'ec'",
          "timestamp": "2026-06-18T14:50:24-07:00",
          "tree_id": "76cad2ba1ca1e9b1c062a1eef1466a28d6cf86d2",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/8705e326ecb29e4074feaa73542245b2df716c99"
        },
        "date": 1781819518325,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 78.81,
            "unit": "KiB",
            "extra": "RAM Size: 14.99 KiB\nDependency Count: 328\nVersion: rustc 1.96.0 (ac68faa20 2026-05-25)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "41ef81a0248408ea7aaa8b1fb8de97c2074df7a6",
          "message": "dev-qemu: Add minimal tasks for completing HID handshake (#31)",
          "timestamp": "2026-06-26T13:37:08-07:00",
          "tree_id": "15f86488a49922cfd5f0838bbffe7f3b184957c5",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/41ef81a0248408ea7aaa8b1fb8de97c2074df7a6"
        },
        "date": 1782506326069,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 78.81,
            "unit": "KiB",
            "extra": "RAM Size: 14.99 KiB\nDependency Count: 328\nVersion: rustc 1.96.0 (ac68faa20 2026-05-25)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dymk@users.noreply.github.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "73b0db1a017cc9148666a4ef536f179794da6f9d",
          "message": "Modernize EC to embedded-services main (#33)\n\nBump the embedded-services git pin off the stale 62d4ea9 onto current\nmain (6d7dbbf, which carries the new default_mctp_serial constructor),\nporting the shared mock to the new battery Registration model and the\nnew spawn_service! init-closure form.\n\nplatform-common/src/mock:\n- battery.rs: rewrite to the fuel-gauge Registration model. The OEM\n  owns a Mutex<GlobalRawMutex, MockFuelGauge> and drives it directly;\n  the service is bs::Service::new(ArrayRegistration{..}). Replaces the\n  removed Device / MockBattery / execute_event API.\n- thermal.rs: wrap the sensor and fan spawn_service! args in the new\n  |resources| Service::new(resources, InitParams{..}) closures.\n- time_alarm.rs: switch to the positional tas::Service::new closure.\n- mod.rs: update the relay-handler battery type argument.\n\nBump all five platform locks (dev-mec was at 5cc395f1) and add\ncrc / crc-catalog / embedded-mcu-hal 0.3.0 cargo-vet exemptions to the\nfour CI platforms (dev-mec has no supply-chain store). No per-platform\ncode changes: every platform consumes platform_common::mock only.\n\ndev-qemu unifies embedded-mcu-hal on crates.io: time-alarm-service\n(from embedded-services main), embassy-qemu-riscv, and dev-qemu's own\nHID dep all use the crates.io 0.3.0 rather than mixing crates.io and\ngit sources of the identical crate, which collide on defmt's derive\nsymbols under LTO (surfaces only in the release build, not cargo check).\n\nUnblocks dropping the F1.1 fork [patch] override.\n\nAssisted-by: GitHub Copilot:claude-opus-4.8",
          "timestamp": "2026-06-29T12:04:54-07:00",
          "tree_id": "faa8eac9b7845c050e64a55529048dbc047da0db",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/73b0db1a017cc9148666a4ef536f179794da6f9d"
        },
        "date": 1782759999325,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 68.88,
            "unit": "KiB",
            "extra": "RAM Size: 13.59 KiB\nDependency Count: 334\nVersion: rustc 1.96.0 (ac68faa20 2026-05-25)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dymk@users.noreply.github.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ed17ddeb3c3150ce87ad8e3b8a2d96a12b414352",
          "message": "Switch all platforms to the MctpSerial uart-service (#36)\n\nEvery platform drove its uart-service through\n`DefaultService::default_smbusespi` (SMBus/eSPI framing). Switch all\nfive to `MctpSerialService::default_mctp_serial` so the EC link speaks\nDSP0253 serial (`MctpSerialMedium`) — the same framing the rest of the\nstack now uses — and retire the SMBus/eSPI path.\n\n`ec-test-cli` was updated to speak DSP0253 in odp-platform-common; bump\n`EC_TEST_CLI_REV` to that revision so the dev-qemu integration test\nexercises the unified wire format end to end.\n\nAssisted-by: GitHub Copilot:claude-opus-4.8",
          "timestamp": "2026-07-02T13:37:35-07:00",
          "tree_id": "b3ac045ad9b9b39b4e27e1b0746a4d2309b54a57",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/ed17ddeb3c3150ce87ad8e3b8a2d96a12b414352"
        },
        "date": 1783024751902,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 70.39,
            "unit": "KiB",
            "extra": "RAM Size: 13.59 KiB\nDependency Count: 334\nVersion: rustc 1.96.1 (31fca3adb 2026-06-26)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dymk@users.noreply.github.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f8c4f3bb014359991d93ec902c2c1359ab1aada2",
          "message": "Add second mock battery (#37)\n\n* Add second mock battery\n\nRegister a distinct 2S fuel gauge as battery 1 so integration tests can verify that callers select a battery by ID.\n\nAssisted-by: GitHub Copilot:gpt-5.6-sol\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\nCopilot-Session: a3539bc8-3a1f-44b3-ba4a-c171a7822595\n\n* Identify mock battery logs\n\nInclude each registered battery ID in update and recovery errors so failures from the two mock gauges are distinguishable.\n\nAssisted-by: GitHub Copilot:gpt-5.6-sol\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\nCopilot-Session: a3539bc8-3a1f-44b3-ba4a-c171a7822595\n\n* Format mock battery logging\n\nApply the platform-common rustfmt layout required by its standalone CI formatting job.\n\nAssisted-by: GitHub Copilot:gpt-5.6-sol\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\nCopilot-Session: a3539bc8-3a1f-44b3-ba4a-c171a7822595\n\n---------\n\nCopilot-Session: a3539bc8-3a1f-44b3-ba4a-c171a7822595",
          "timestamp": "2026-07-29T11:21:02-07:00",
          "tree_id": "f23ba6b2e9040233ad2bbe2d6103c417e8552ba8",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/f8c4f3bb014359991d93ec902c2c1359ab1aada2"
        },
        "date": 1785349376867,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 70.18,
            "unit": "KiB",
            "extra": "RAM Size: 14.00 KiB\nDependency Count: 334\nVersion: rustc 1.97.1 (8bab26f4f 2026-07-14)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "philweber@microsoft.com",
            "name": "philgweber",
            "username": "philgweber"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a018ff0ca21ac95c84b3d3559bda0d11962a0344",
          "message": "Add project documentation mdBook (#39)\n\n* Add project documentation mdBook\n\nCreate a project-owned mdBook per RFC 0044 and migrate the EC\ninterface specification from the centralized documentation repository.\nAdd local build guidance and GitHub Pages publishing.\n\nAssisted-by: GitHub Copilot:gpt-5.6-sol\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* Fix documentation review typos\n\nCorrect the spelling, code identifier, and Markdown fence issues found during review so the imported documentation renders and reads correctly.\n\nAssisted-by: GitHub Copilot:gpt-5.6-sol\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>",
          "timestamp": "2026-08-20T13:22:01-07:00",
          "tree_id": "b1f370cb03268dec78b94d87a580f6abed52f8e8",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/a018ff0ca21ac95c84b3d3559bda0d11962a0344"
        },
        "date": 1787257423010,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 71.03,
            "unit": "KiB",
            "extra": "RAM Size: 14.00 KiB\nDependency Count: 334\nVersion: rustc 1.98.0 (88d9e12ae 2026-08-18)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "139205137+jerrysxie@users.noreply.github.com",
            "name": "Jerry Xie",
            "username": "jerrysxie"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "49bce1239bd736e4af4858259ab6f776a9619a75",
          "message": "docs: add Secure EC overview (#40)\n\n* docs: add Secure EC overview\n\nDocument the project's goals, architecture, security direction, and\nkey repositories in the mdBook. Link the overview from the README and\nfix existing Markdown lint issues.\n\nAssisted-by: GitHub Copilot:gpt-5.3-codex\n\n* docs: address Secure EC review feedback\n\nClarify that security features are planned and improve the overview's\narchitecture, virtual platform, and grammar descriptions.\n\nAssisted-by: GitHub Copilot:gpt-5.3-codex",
          "timestamp": "2026-08-28T12:43:07-05:00",
          "tree_id": "654f9045ce595a83833b5f0afa9952d9f978f78a",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/49bce1239bd736e4af4858259ab6f776a9619a75"
        },
        "date": 1787939092103,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 71.03,
            "unit": "KiB",
            "extra": "RAM Size: 14.00 KiB\nDependency Count: 334\nVersion: rustc 1.98.0 (88d9e12ae 2026-08-18)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "77b14e71c516e3658c8ed565ef2f91bfcf9b119b",
          "message": "Add option for explicit UART socket (#44)",
          "timestamp": "2026-09-04T11:08:03-07:00",
          "tree_id": "1ba9e754d801f9aa8b33095010b38c778234bbed",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/77b14e71c516e3658c8ed565ef2f91bfcf9b119b"
        },
        "date": 1788545387674,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 70.99,
            "unit": "KiB",
            "extra": "RAM Size: 14.00 KiB\nDependency Count: 334\nVersion: rustc 1.98.1 (48a229cea 2026-09-01)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "philweber@microsoft.com",
            "name": "philgweber",
            "username": "philgweber"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c845fde29f9a7aa59c6fd4f31d6c854cc1c01e90",
          "message": "Restructured the EC spec to include HID (#41)\n\n* Restructured the EC spec to include HID\n\n* Address EC specification review feedback\n\nRepair the restructured mdBook navigation and local image links. Clean up the HID descriptor sources so they remain valid Waratah/TOML and correct the reviewed report types and documentation text.\n\nAssisted-by: GitHub Copilot:gpt-5.6-sol\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* Fix flow diagrams and missing media\n\n* Add mermaid support\n\n* Updated to match latest docx documentation\n\n---------\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\nCo-authored-by: pgweber <pgweber.mail@gmail.com>",
          "timestamp": "2026-09-15T20:32:25-07:00",
          "tree_id": "037ec76ea89c39dd1a9a9e6d89a3571f3bf10436",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/c845fde29f9a7aa59c6fd4f31d6c854cc1c01e90"
        },
        "date": 1789529643074,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 70.99,
            "unit": "KiB",
            "extra": "RAM Size: 14.00 KiB\nDependency Count: 334\nVersion: rustc 1.98.1 (48a229cea 2026-09-01)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "philweber@microsoft.com",
            "name": "philgweber",
            "username": "philgweber"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f4758e3d30a774b94df3b7b0028f83841fc9c217",
          "message": "Clean up HUTRR document headers (#45)\n\n* Restructured the EC spec to include HID\n\n* Address EC specification review feedback\n\nRepair the restructured mdBook navigation and local image links. Clean up the HID descriptor sources so they remain valid Waratah/TOML and correct the reviewed report types and documentation text.\n\nAssisted-by: GitHub Copilot:gpt-5.6-sol\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* Fix flow diagrams and missing media\n\n* Add mermaid support\n\n* Updated to match latest docx documentation\n\n* Cleaned up headers on the HUTRR docs\n\n---------\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\nCo-authored-by: pgweber <pgweber.mail@gmail.com>",
          "timestamp": "2026-09-15T20:48:30-07:00",
          "tree_id": "2d76fd3696bcee2fd50954d84f24816b278609f5",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/f4758e3d30a774b94df3b7b0028f83841fc9c217"
        },
        "date": 1789530612347,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 70.99,
            "unit": "KiB",
            "extra": "RAM Size: 14.00 KiB\nDependency Count: 334\nVersion: rustc 1.98.1 (48a229cea 2026-09-01)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dymk@users.noreply.github.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7eaab28bd394159c0510e8c86e5d2d767d3d7a2f",
          "message": "Clarify TimeAlarm relay and ACPI contracts (#47)\n\n* Clarify TimeAlarm relay command contract\n\nDocument the existing nine-command mapping, setter status, timestamp padding compatibility, and relevant FF-A sample offsets without adding wake or notification integration.\n\nAssisted-by: GitHub Copilot:gpt-6-astra\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* Align examples with ACPI method semantics\n\nDistinguish method-specific failure values from relay status, return a timestamp buffer, and declare the required arguments. Document existing timestamp decoder compatibility restrictions.\n\nAssisted-by: GitHub Copilot:gpt-6-astra\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* Distinguish getter failure layers\n\nClarify that SP response sentinels differ from the ACPI examples fallback policy when FF-A delivery fails or is unavailable.\n\nAssisted-by: GitHub Copilot:gpt-6-astra\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Felipe Balbi <felipe.balbi@microsoft.com>\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>",
          "timestamp": "2026-09-24T11:52:56-07:00",
          "tree_id": "74e877d596230624d1692622a9f252a8d01307fb",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/7eaab28bd394159c0510e8c86e5d2d767d3d7a2f"
        },
        "date": 1790276083204,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 70.99,
            "unit": "KiB",
            "extra": "RAM Size: 14.00 KiB\nDependency Count: 334\nVersion: rustc 1.98.1 (48a229cea 2026-09-01)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "458962af336dd297f207b40689b6dafcc1011059",
          "message": "dev-qemu: Incorporate HID time-alarm (#53)",
          "timestamp": "2026-10-09T11:57:59-07:00",
          "tree_id": "24d089ab458401bac9cc2b90ad40e3c8e3fe2b1e",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/458962af336dd297f207b40689b6dafcc1011059"
        },
        "date": 1791572378397,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 71.61,
            "unit": "KiB",
            "extra": "RAM Size: 14.00 KiB\nDependency Count: 340\nVersion: rustc 1.99.0 (b940084d7 2026-09-28)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dymk@users.noreply.github.com",
            "name": "Dylan Knutson",
            "username": "dymk"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2abf7b68c5c1985868a513bddb5c9ec5d47bf957",
          "message": "Select TimeAlarm source from emulated GPIO2 (#51)\n\n* Wire the QEMU TimeAlarm wake fixture\n\nConfigure an explicit AC or DC source before starting the timer runner\nand drive its latched wake level on GPIO1. Disable initial fixture alarms\nto keep startup idle-low and leave ordinary initialization unchanged.\n\nPreserve upstream's shared HID TimeAlarm and MCTP services and the\none-argument initializer. Pin the rebased library wake changes and retain\nthe HAL's zero-gap I2C transaction-boundary fix.\n\nAssisted-by: GitHub Copilot:gpt-6-astra\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* Select TimeAlarm source from emulated GPIO2\n\nRequire an initialized input before starting the runner and track source changes with GPIO level interrupts. Preserve default builds and the construction-time wake fixtures.\n\nAssisted-by: GitHub Copilot:gpt-6-astra\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Felipe Balbi <felipe.balbi@microsoft.com>\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>",
          "timestamp": "2026-10-20T11:41:12-07:00",
          "tree_id": "d893b4ff0bc98cd475bb2e8e8fec5aef1e278308",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/2abf7b68c5c1985868a513bddb5c9ec5d47bf957"
        },
        "date": 1792521780233,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 71.91,
            "unit": "KiB",
            "extra": "RAM Size: 14.01 KiB\nDependency Count: 340\nVersion: rustc 1.99.1 (58cf8f9c3 2026-10-13)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "matteotullo@microsoft.com",
            "name": "Matteo Tullo",
            "username": "tullom"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8329cda2cc777ff5da3ed1207adebfb942a7c568",
          "message": "feat(mock): Make second fuel gauge opt-in (#56)",
          "timestamp": "2026-11-10T13:28:59-08:00",
          "tree_id": "4072341ec2fdb4b846e4b82d884d3370c28afd77",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/8329cda2cc777ff5da3ed1207adebfb942a7c568"
        },
        "date": 1794346219428,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 71.85,
            "unit": "KiB",
            "extra": "RAM Size: 13.62 KiB\nDependency Count: 340\nVersion: rustc 1.99.1 (58cf8f9c3 2026-10-13)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "matteotullo@microsoft.com",
            "name": "Matteo Tullo",
            "username": "tullom"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "237a7b85f588b9809c0e8d873dea7b4c6b32c3a4",
          "message": "chore(deps): update embedded-services (#57)\n\nUpdate battery registration with power-policy routing.\n\nShare TimeAlarm wake config and GPIO handling so other platforms\ncan reuse the logic without depending on QEMU's HAL.",
          "timestamp": "2026-11-10T15:48:46-07:00",
          "tree_id": "aa3d670eaa0c460093b03d3d5dbc1250f59ac535",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/237a7b85f588b9809c0e8d873dea7b4c6b32c3a4"
        },
        "date": 1794351026709,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 72.11,
            "unit": "KiB",
            "extra": "RAM Size: 13.64 KiB\nDependency Count: 343\nVersion: rustc 1.99.1 (58cf8f9c3 2026-10-13)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "matteotullo@microsoft.com",
            "name": "Matteo Tullo",
            "username": "tullom"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "89f75c2e83020540dfb19440a502547f6558ab43",
          "message": "feat(mock): Drive battery _PSR from power policy (#58)\n\nAdd a mock power policy so battery _PSR follows a mock wall adapter,\nplugged in and out by GPIO2 on dev-qemu. Bump QEMU to latest qemu-builder hash for\nGPIO2 and let qemu-ec.sh set it up for time-alarm-power-input builds.\n\nAssisted-by: GitHub Copilot:claude-opus-5.5",
          "timestamp": "2026-11-13T12:33:27-08:00",
          "tree_id": "465639c224cbcc33209bf3b234baf15cbcde276c",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/89f75c2e83020540dfb19440a502547f6558ab43"
        },
        "date": 1794602090778,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 87.45,
            "unit": "KiB",
            "extra": "RAM Size: 14.49 KiB\nDependency Count: 352\nVersion: rustc 1.100.0 (0ef1bc386 2026-11-09)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kdinelle@microsoft.com",
            "name": "Kurtis Dinelle",
            "username": "kurtjd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fd17955956fc0ed709ebbe18998a68b75e6fec94",
          "message": "Add dev-zephyr platform (#64)",
          "timestamp": "2026-12-18T08:07:04-08:00",
          "tree_id": "19b26ac1a7b63c31fe56b35e0dfee2307e63b246",
          "url": "https://github.com/OpenDevicePartnership/odp-embedded-controller/commit/fd17955956fc0ed709ebbe18998a68b75e6fec94"
        },
        "date": 1797610117569,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Binary Size",
            "value": 87.48,
            "unit": "KiB",
            "extra": "RAM Size: 14.49 KiB\nDependency Count: 352\nVersion: rustc 1.100.1 (20ddd0171 2026-11-25)"
          }
        ]
      }
    ]
  }
}