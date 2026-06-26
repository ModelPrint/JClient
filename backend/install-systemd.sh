#!/bin/bash
set -euo pipefail

SERVICE_NAME="jclient-backend"
SERVICE_FILE="jclient-backend.service"
BACKEND_SRC="$(dirname "$0")"
INSTALL_DIR="/opt/jclient/backend"

echo "[*] Creating jclient system user..."
if ! id -u jclient &>/dev/null; then
    sudo useradd --system --no-create-home --shell /usr/sbin/nologin jclient
fi

echo "[*] Creating install directory..."
sudo mkdir -p "$INSTALL_DIR"

echo "[*] Copying backend files..."
sudo cp -r "$BACKEND_SRC"/* "$INSTALL_DIR/"

echo "[*] Installing npm dependencies..."
cd "$INSTALL_DIR"
sudo npm install --production

echo "[*] Setting permissions..."
sudo chown -R jclient:jclient "$INSTALL_DIR"

echo "[*] Installing systemd service..."
sudo cp "$BACKEND_SRC/$SERVICE_FILE" /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable "$SERVICE_NAME"

echo "[*] Creating environment file..."
if [ ! -f /etc/jclient/backend.env ]; then
    sudo mkdir -p /etc/jclient
    echo "PORT=3001" | sudo tee /etc/jclient/backend.env
    echo "NODE_ENV=production" | sudo tee -a /etc/jclient/backend.env
    sudo chmod 600 /etc/jclient/backend.env
fi

echo "[+] Starting service..."
sudo systemctl start "$SERVICE_NAME"
sudo systemctl status "$SERVICE_NAME" --no-pager

echo "[+] Done! Use: journalctl -u $SERVICE_NAME -f"
