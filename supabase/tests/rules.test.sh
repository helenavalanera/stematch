#!/usr/bin/env bash
# Testa as regras de acesso em um Postgres temporário. Uso: npm run test:db
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
bin="$(ls -d /usr/lib/postgresql/*/bin | tail -1)"
dir="$(mktemp -d)"
run() { if [ "$(id -u)" = 0 ]; then chown -R postgres "$dir"; su postgres -s /bin/bash -c "$1"; else bash -c "$1"; fi; }
trap 'run "$bin/pg_ctl -D $dir/data -m immediate stop" >/dev/null 2>&1 || true; rm -rf "$dir"' EXIT
cp "$here/../schema.sql" "$here/setup.sql" "$here/rules.sql" "$dir/"
run "$bin/initdb -D $dir/data -A trust" >/dev/null
run "$bin/pg_ctl -D $dir/data -o \"-k $dir -c listen_addresses=''\" -l $dir/log -w start" >/dev/null
run "psql -qAt -h $dir -d postgres -v ON_ERROR_STOP=1 -f $dir/setup.sql -f $dir/schema.sql -f $dir/rules.sql"
