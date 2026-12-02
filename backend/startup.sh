#!/bin/sh
set -eu

node dist/auth-migrate.js
node dist/migrate.js
exec node dist/main.js
