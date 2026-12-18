# dev-zephyr

Run the upstream [Zephyr ODP sample](https://github.com/OpenDevicePartnership/zephyr-lang-rust/tree/secure-ec-poc/samples/zephyr-odp)
on `native_sim/native/64`. No board, Docker, Zephyr SDK or pre-existing West workspace is needed.

## Quick start

Use 64-bit Linux (x86-64 or AArch64, including WSL2) with [Rust via rustup](https://rustup.rs/),
Python 3.12+ and CMake 3.28+. On Ubuntu 24.04 or newer, install the host tools once:

```sh
sudo apt install git python3-venv build-essential cmake ninja-build device-tree-compiler libclang-dev
```

From the repository root:

```sh
cd platform/dev-zephyr
./zephyr-ec.sh
```

The first run needs internet access and may take a few minutes. The launcher adds the
matching Rust target, creates a private Python environment with West, fetches the two
pinned repositories in [west.yml](./west.yml), then builds and starts the EC. Run the same
command again for an incremental build. The workspace and build log are cached under
`target/`, keyed by the manifest.

Look for `Embedded services initialized` and periodic `Temperature:` readings in the
terminal. A steady `0 C` is normal for the emulated sensor. Press **Ctrl+C** to stop.

## Talk to the EC (optional)

The simulator prints two serial ports. `uart` is the console; **`uart_1` is the EC
command port**. If it prints `uart_1 connected to pseudotty: /dev/pts/12`, try these
commands in another terminal with [ec-test-cli](https://github.com/OpenDevicePartnership/odp-platform-common/tree/main/ec/test-cli):

```sh
ec-test-cli --port /dev/pts/12 thermal get-temperature
ec-test-cli --port /dev/pts/12 battery get-bst
ec-test-cli --port /dev/pts/12 rtc get-real-time
```

Use the `uart_1` path from your own run; it can change between launches.

For a live dashboard, use [ec-test-tui](https://github.com/OpenDevicePartnership/odp-platform-common/tree/main/ec/test-tui)
instead of the CLI:

```sh
ec-test-tui --source serial --port /dev/pts/12
```

The launcher enables [buffered UART reads](./native_sim.conf) so the TUI can
fetch all seven thermal values in one refresh. The thermal indicator should
turn green after the first refresh, even with a simulated temperature of `0 C`.

If you see `Device or resource busy`, check `lsof /dev/pts/12` with your actual
`uart_1` path. Close any other serial client before retrying. If no client is
listed, an interrupted client may have left the port in exclusive mode. Press
**Ctrl+C** in the simulator terminal and rerun `./zephyr-ec.sh` to create a fresh
port. Use the `uart_1` path printed at startup.

## Development

```sh
./zephyr-ec.sh --prepare          # Set up the workspace without building
./zephyr-ec.sh --build-only       # Build without launching
./zephyr-ec.sh --pristine         # Rebuild from scratch and launch
./zephyr-ec.sh -- --stop_at=5     # Stop after five simulated seconds
```

To test local changes to Zephyr or the sample, point the launcher at an already
configured West workspace containing `zephyr/` and `modules/lang/rust/samples/zephyr-odp/`:

```sh
ODP_ZEPHYR_WORKSPACE=~/my-workspace ./zephyr-ec.sh
```

This skips provisioning and `west update`. The launcher uses the workspace's `.venv`
if it contains West, otherwise `west` from `PATH`. It builds separately in `target/build-local/`.
