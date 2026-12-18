#!/usr/bin/env bash
set -euo pipefail

usage() {
    cat <<'EOF'
Usage: zephyr-ec.sh [--prepare | --build-only] [--pristine] [-- SIMULATOR_ARGS...]

By default, prepare, build and run the ODP EC on Zephyr native_sim/native/64.
  --prepare     Set up the workspace without building
  --build-only  Build without starting the simulator
  --pristine    Rebuild from scratch, keeping downloaded dependencies
  -h, --help    Show this help

Set ODP_ZEPHYR_WORKSPACE to use an existing, configured West workspace instead.
EOF
}

die() { echo "dev-zephyr: $*" >&2; exit 1; }

mode=run
pristine=auto
while (( $# )); do
    case "$1" in
        --prepare|--build-only)
            [[ $mode == run ]] || die "Choose either --prepare or --build-only."
            mode=$1 ;;
        --pristine) pristine=always ;;
        -h|--help) usage; exit 0 ;;
        --) shift; break ;;
        *) die "Unknown option: $1 (see --help)" ;;
    esac
    shift
done
[[ $mode != --prepare || $pristine == auto ]] || die "--pristine requires a build."
[[ $mode == run || $# == 0 ]] || die "Simulator arguments require a run."

case "$(uname -sm)" in
    "Linux x86_64") rust_target=x86_64-unknown-none ;;
    "Linux aarch64") rust_target=aarch64-unknown-none ;;
    *) die "Use 64-bit Linux (x86_64 or AArch64), including WSL2." ;;
esac

root=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
sample=modules/lang/rust/samples/zephyr-odp

use_venv() {
    export VIRTUAL_ENV="$PWD/.venv"
    export PATH="$VIRTUAL_ENV/bin:$PATH"
}

prepare() {
    for tool in git python3 gcc make cmake ninja dtc; do
        command -v "$tool" >/dev/null || die "Missing $tool. On Ubuntu 24.04 or newer, install:
  sudo apt install git python3-venv build-essential cmake ninja-build device-tree-compiler libclang-dev"
    done
    python3 -c 'import sys; sys.exit(sys.version_info < (3, 12))' || die "Python 3.12 or newer is required."
    command -v rustup >/dev/null || die "Install Rust with rustup: https://rustup.rs/"

    # A new manifest gets a fresh workspace, including CMake's cached paths.
    local revision
    revision=$(git hash-object "$root/west.yml")
    mkdir -p "$root/target/${revision:0:12}"
    cd "$root/target/${revision:0:12}"
    unset ZEPHYR_BASE ZEPHYR_SDK_INSTALL_DIR
    export ZEPHYR_TOOLCHAIN_VARIANT=host
    if ! rustup target list --installed | grep -Fxq "$rust_target"; then
        rustup target add "$rust_target"
    fi

    if [[ -f .venv/.ready && -x .venv/bin/python && -x .venv/bin/west && -f .west/config &&
          -f zephyr/CMakeLists.txt && -f "$sample/CMakeLists.txt" ]]; then
        use_venv
        return
    fi

    echo "Preparing Zephyr and the ODP sample (first run may take a few minutes)..."
    rm -f .venv/.ready
    python3 -m venv .venv || die "Could not create the Python environment. On Ubuntu install python3-venv."
    use_venv
    export PIP_DISABLE_PIP_VERSION_CHECK=1
    .venv/bin/python -m pip install --quiet west==1.5.0
    mkdir -p manifest
    cp "$root/west.yml" manifest/
    if [[ ! -f .west/config ]]; then
        west init -l manifest
    fi
    west update --narrow
    echo "Installing Zephyr's Python dependencies in the local virtual environment..."
    .venv/bin/python -m pip install --quiet -r zephyr/scripts/requirements-base.txt
    touch .venv/.ready
}

if [[ -n ${ODP_ZEPHYR_WORKSPACE:-} ]]; then
    cd -- "$ODP_ZEPHYR_WORKSPACE"
    [[ -f .west/config && -d zephyr && -f "$sample/CMakeLists.txt" ]] ||
        die "Expected a West workspace containing zephyr/ and $sample/ in $PWD."
    if [[ -x .venv/bin/west ]]; then
        use_venv
    fi
    command -v west >/dev/null || die "Activate your workspace's Python environment with West installed."
    build="$root/target/build-local"
else
    prepare
    build="$PWD/build-native"
fi

if [[ $mode == --prepare ]]; then
    echo "Zephyr workspace ready: $PWD"
    exit 0
fi

export ZEPHYR_BASE="$PWD/zephyr"
export EXTRA_CONF_FILE="${EXTRA_CONF_FILE:+$EXTRA_CONF_FILE;}$root/native_sim.conf"
# A CMake reconfigure alone can leave Cargo using bindings for the old UART API.
if [[ -d "$build" ]] && ! cmp -s "$root/native_sim.conf" "$build/.dev-zephyr-config"; then
    pristine=always
fi

mkdir -p "$root/target"
echo "Building ODP EC for native_sim/native/64 (log: $build.log)..."
west build -p "$pristine" -b native_sim/native/64 -d "$build" "$sample" >"$build.log" 2>&1 || {
    status=$?
    cat "$build.log" >&2
    exit "$status"
}
cp "$root/native_sim.conf" "$build/.dev-zephyr-config"
if [[ $mode == --build-only ]]; then
    echo "Built $build/zephyr/zephyr.exe"
    exit 0
fi

echo "Starting ODP EC. Use the uart_1 PTY for EC commands. Press Ctrl+C to stop."
cd "$build"
exec ./zephyr/zephyr.exe --rt "$@"
