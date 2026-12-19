/**
 * Send a destination to the car's navigation using credentials from auth.json.
 * Run: `yarn send-route <vin> <title> <latitude> <longitude> [street] [postalCode] [city]`
 */
import fs from 'node:fs/promises';
import path from 'node:path';

import { MercedesBenzClient } from '../src';

const AUTH_FILE = path.resolve(__dirname, '..', 'auth.json');

async function main() {
  const [vin, title, latitude, longitude, street, postalCode, city] = process.argv.slice(2);
  if (!vin || !title || !latitude || !longitude) {
    console.error('usage: yarn send-route <vin> <title> <latitude> <longitude> [street] [postalCode] [city]');
    process.exit(1);
  }

  const auth = JSON.parse(await fs.readFile(AUTH_FILE, 'utf8'));
  const client = new MercedesBenzClient({
    deviceId: auth.deviceId,
    token: { accessToken: auth.accessToken, refreshToken: auth.refreshToken, expiresAt: auth.expiresAt },
  });

  await client.sendRoute(vin, { title, latitude: Number(latitude), longitude: Number(longitude), street, postalCode, city });
  console.log('sent');
}

main().catch((err) => {
  console.error(err.response ? { status: err.response.status, data: err.response.data } : err);
  process.exit(1);
});
