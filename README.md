# odp-embedded-controller

Public reference and demo firmware for Embedded Controllers (EC) built on
[Open Device Partnership](https://github.com/OpenDevicePartnership) components.
This repository contains development targets suitable for experimentation,
integration testing, and as a starting point for downstream EC projects.

The ODP Secure Embedded Controller (Secure EC) project is building an
open-source, microcontroller-agnostic EC platform with reusable Rust firmware,
standardized host interfaces, and planned security capabilities including secure
boot, device identity, and attestation. See the
[Secure EC overview](./docs/src/secure-ec-overview.md) for the project goals,
architecture, current areas of investment, and key repositories.

## Scope

This repository hosts four Cargo-based development targets, their shared
`platform-common` library, and a launcher for the Zephyr ODP sample.
Vendor- and silicon-specific production
platforms are maintained separately and are not in scope here.

## Platforms

| Platform | Role | Target |
| ----- | ---- | ------ |
| `platform-common` | Shared `no_std` library crate — HAL traits, board abstractions, common services | (library, no build target) |
| `dev-imxrt` | Development target on NXP i.MXRT685S (Cortex-M33) | `thumbv8m.main-none-eabihf` |
| `dev-mcxa` | Development target on NXP MCXA266 (Cortex-M33) | `thumbv8m.main-none-eabihf` |
| `dev-npcx` | Development target on Nuvoton NPCX498M (Cortex-M4F) | `thumbv7em-none-eabihf` |
| `dev-qemu` | Development target under QEMU `ec` machine (RISC-V 32-bit) | `riscv32imac-unknown-none-elf` |
| [dev-zephyr](./platform/dev-zephyr/README.md) | Zephyr ODP sample on 64-bit Linux or WSL2 | `native_sim/native/64` |

`platform-common` is consumed by each Cargo-based `dev-*` crate and contains no platform-specific code.

## Try ODP on Zephyr without hardware

With [the host prerequisites](./platform/dev-zephyr/README.md#quick-start) installed, run:

```sh
./platform/dev-zephyr/zephyr-ec.sh
```

The launcher downloads and builds the upstream sample on first use. Watch the EC
services start and report simulated temperatures, then press Ctrl+C to stop.

## Toolchain

Toolchain channel and targets are pinned in `rust-toolchain.toml`:

- Channel: `stable`
- Pre-installed targets: `thumbv8m.main-none-eabihf`, `thumbv7em-none-eabihf`, `riscv32imac-unknown-none-elf`
- Components: `rust-src`, `rustfmt`, `llvm-tools-preview`, `clippy`

All three `dev-*` targets are installed automatically the first time `cargo` is
invoked inside this repo; no manual `rustup target add` is required.

`dev-imxrt`, `dev-mcxa`, and `dev-npcx` link via [`flip-link`](https://github.com/knurling-rs/flip-link)
for stack-overflow protection. Install it once:

```console
cargo install flip-link --locked
```

## Build

Build and lint a single Cargo-based platform:

```console
cd platform/<name>
cargo build --locked
cargo clippy --locked -- -D warnings
```

For example, to build `dev-qemu`:

```console
cd platform/dev-qemu
cargo build --locked
```

Format checks are run per crate:

```console
cd platform/<name>
cargo fmt --check
```

Dependency policy (licenses, sources, advisories) is enforced by
[cargo-deny](https://github.com/EmbarkStudios/cargo-deny) using `deny.toml`:

```console
cd platform/<name>
cargo deny --locked check
```

### Full local quality gate

`scripts/check-all.sh` runs the Cargo gates (fmt + build + clippy -D warnings +
cargo-deny) across the Cargo platforms and syntax-checks the Zephyr launcher:

```console
bash scripts/check-all.sh
```

It installs `flip-link` on demand and skips `cargo-deny` gracefully if it
isn't installed. Run it before opening a PR to reproduce CI locally.

### Troubleshooting

- **`linker 'flip-link' not found`** — building `dev-imxrt` or `dev-npcx`
  requires `flip-link`. Install with `cargo install flip-link --locked`.
- **`unsupported target` from `semihosting`** — make sure you're running
  `cargo` from inside a `platform/<name>/` directory so `.cargo/config.toml`
  is picked up (it sets the build target). Building with
  `--manifest-path` from the repo root bypasses the per-platform target
  config and will fail for `dev-qemu`.
- **`can't find crate for 'core'`** — the toolchain file targets didn't
  install. Run `rustup show` from the repo root to force installation, or
  `rustup target add <target>` explicitly.

## Continuous Integration

CI lives under `.github/workflows/`:

- `check.yml` — per-platform fmt, clippy, build, doc, cargo-hack, cargo-deny,
  cargo-machete, and msrv for the Cargo platforms, plus a `dev-zephyr` boot test.
- `nostd.yml` — verifies `platform-common` and the Cargo platforms remain `no_std`-clean.
- `benchmark.yml`, `rolling.yml` — secondary lanes (binsize tracking on
  `dev-imxrt`/`dev-npcx`; nightly dep update verification).
- `docs.yml` — builds the project mdBook and publishes it to GitHub Pages
  after documentation changes land on `main`.

## Documentation

Project documentation, including the Embedded Controller Interface
specification, is maintained as an [mdBook](./docs/README.md). Build it
locally with:

```console
mdbook serve docs --open
```

## Contributing

Code review ownership is defined in `CODEOWNERS`. Please open issues and PRs
against `main`.

## License

Licensed under the MIT License. See [LICENSE](./LICENSE).
