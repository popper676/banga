import { NextResponse } from 'next/server';
import { existsSync } from 'fs';
import { join } from 'path';

/**
 * File-based Killswitch for API routes
 * 
 * Usage in API route:
 * import { checkKillswitch, killswitchResponse } from '@/lib/killswitch';
 * 
 * export async function GET(request: Request) {
 *   if (checkKillswitch()) {
 *     return killswitchResponse();
 *   }
 *   // ... rest of your code
 * }
 * 
 * SSH Commands:
 * OFF: touch /var/www/banga-portal/MAINTENANCE
 * ON:  rm /var/www/banga-portal/MAINTENANCE
 */

const MAINTENANCE_FILE = join(process.cwd(), 'MAINTENANCE');

export function checkKillswitch(): boolean {
    try {
        return existsSync(MAINTENANCE_FILE);
    } catch {
        return false;
    }
}

export function killswitchResponse() {
    return NextResponse.json(
        {
            error: 'Service temporarily unavailable',
            maintenance: true,
            message: 'The service is currently under maintenance. Please contact administrator.',
        },
        { status: 503 }
    );
}
