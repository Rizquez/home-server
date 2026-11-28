#!/usr/bin/env bash
set -euo pipefail

ROOT="/srv/peka"
MODE="${1:---dry-run}"

case "$MODE" in
    --dry-run)
        echo "Files and directories that would be deleted:"
        find "$ROOT" \
            \( -type d -name '__MACOSX' -prune \) -o \
            \( -type f -name '._*' \) -print
        find "$ROOT" -type d -name '__MACOSX' -prune -print
        ;;

    --clean)
        echo "Removing metadata from macOS..."

        find "$ROOT" \
            -type d -name '__MACOSX' -prune \
            -exec rm -rf -- {} +

        find "$ROOT" \
            -type f -name '._*' \
            -delete

        echo "Cleaning complete."
        ;;

    *)
        echo "Use: $0 [--dry-run|--clean]" >&2
        exit 1
        ;;
esac
