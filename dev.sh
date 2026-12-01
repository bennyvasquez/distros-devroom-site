#!/usr/bin/env bash
# Run the site locally. The port defaults to 1317 (other local projects use 1313); set DEV_PORT to change it.
exec hugo server --port "${DEV_PORT:-1317}" "$@"
