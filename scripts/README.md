# clean-macos.sh

Script to locate and remove macOS metadata (`__MACOSX` and `._*` files) within `/srv/peka`.

## Usage

```bash
# Show which items would be deleted, without actually deleting them
/srv/peka/scripts/clean-macos.sh

# Delete the items found
/srv/peka/scripts/clean-macos.sh --clean
```

> [!WARNING]
> Check the output of the --dry-run mode before running the cleanup: deletion is irreversible.
> Avoid running it on data or backups that need to retain AppleDouble metadata.
