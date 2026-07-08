import * as Crypto from 'expo-crypto';

const PATH_URL = process.env.EXPO_PUBLIC_3XUI_WEBBASEPATH

const loginCache = new Map<string, number>(); // hostname → expiry ms
const SESSION_TTL_MS = 60 * 60 * 1000; // assume 1-hour panel session

function proxyUrl(server: XuiServer, apiPath: string): string {
    return `https://${server.hostname}:${server.port}/${PATH_URL}${apiPath}`;
}

function getApiToken(server: XuiServer): string | undefined {
    const label = server.hostname.slice(0, 3).toUpperCase();
    
    // In Expo production builds, process.env variables are statically inline-replaced by Babel.
    // Dynamic access like process.env[`EXPO_PUBLIC_${label}_PANEL_API_TOKEN`] evaluates to undefined.
    // We must explicitly write out the full process.env variable names.
    switch (label) {
        case 'SK1': return process.env.EXPO_PUBLIC_SK1_PANEL_API_TOKEN;
        case 'SK2': return process.env.EXPO_PUBLIC_SK2_PANEL_API_TOKEN;
        case 'ES8': return process.env.EXPO_PUBLIC_ES8_PANEL_API_TOKEN;
        default: return undefined;
    }
}

async function xuiFetch(server: XuiServer, apiPath: string, options: RequestInit = {}): Promise<Response> {
    const token = getApiToken(server);
    const headers = new Headers(options.headers);

    if (token) {
        headers.set('Authorization', `Bearer ${token}`);
    }

    return fetch(proxyUrl(server, apiPath), {
        ...options,
        headers,
        credentials: 'omit',
    });
}

// ─── Step 1: Login (with caching) ────────────────────────────────────────────

export async function xuiLogin(server: XuiServer): Promise<void> {
    if (getApiToken(server)) return;

    const cached = loginCache.get(server.hostname);
    if (cached && cached > Date.now()) return;

    const username = process.env.EXPO_PUBLIC_3XUI_USERNAME;
    const password = process.env.EXPO_PUBLIC_3XUI_PASSWORD;

    const res = await xuiFetch(server, '/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ username, password }),
    });

    if (!res.ok) throw new Error(`3x-ui login failed: ${res.status}`);

    const body = await res.json();
    if (!body.success) throw new Error(`3x-ui login rejected: ${body.msg}`);

    loginCache.set(server.hostname, Date.now() + SESSION_TTL_MS);
}

// ─── Step 2: List Inbounds ────────────────────────────────────────────────────

export async function xuiListInbounds(server: XuiServer): Promise<XuiInbound[]> {
    await xuiLogin(server);

    const res = await xuiFetch(server, '/panel/api/inbounds/list');

    if (!res.ok) throw new Error(`3x-ui listInbounds failed: ${res.status}`);

    const body = await res.json();
    if (!body.success) throw new Error(`3x-ui listInbounds rejected: ${body.msg}`);

    return body.obj as XuiInbound[];
}

// ─── Step 3: Add Client ───────────────────────────────────────────────────────

export async function xuiAddClient(
    server: XuiServer,
    inboundId: number,
    { email, expiryTime, subId }: XuiClientPayload,
): Promise<void> {
    await xuiLogin(server);

    const uuid = Crypto.randomUUID();
    const res = await xuiFetch(server, '/panel/api/clients/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            inboundIds: [inboundId],
            client: {
                id: uuid,
                password: uuid,
                email,
                enable: true,
                expiryTime,
                limitIp: 0,
                totalGB: 0,
                tgId: 0,
                subId: subId ?? '',
                flow: '',
            },
        }),
    });

    if (!res.ok) throw new Error(`3x-ui addClient failed: ${res.status}`);

    const body = await res.json();
    if (!body.success) throw new Error(`3x-ui addClient rejected: ${body.msg}`);
}

export async function xuiGetSubLinks(server: XuiServer, subId: string): Promise<string[]> {
    await xuiLogin(server);
    const res = await xuiFetch(server, `/panel/api/clients/subLinks/${subId}`);
    if (!res.ok) throw new Error(`3x-ui subLinks failed: ${res.status}`);
    const body = await res.json();
    if (!body.success) throw new Error(`3x-ui subLinks rejected: ${body.msg}`);
    return body.obj as string[];
}

// ─── Orchestrator ─────────────────────────────────────────────────────────────

function generateSubId(): string {
    return Array.from(Crypto.getRandomValues(new Uint8Array(8)))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
}

export async function createXuiClient(
    endDate: string,
    server: XuiServer,
    inboundId: number,
    clientEmail: string,
): Promise<string> {
    const expiryTime = new Date(endDate).getTime();
    const subId = generateSubId();

    await xuiLogin(server);
    await xuiAddClient(server, inboundId, { email: clientEmail, expiryTime, subId });

    const subLinks = await xuiGetSubLinks(server, subId);
    return subLinks[0] || '';
}

// ─── Delete Client ────────────────────────────────────────────────────────────

export async function deleteXuiClient(
    clientEmail: string,
    server: XuiServer,
): Promise<void> {
    await xuiLogin(server);

    const res = await xuiFetch(
        server,
        `/panel/api/clients/del/${encodeURIComponent(clientEmail)}`,
        {
            method: 'POST',
        },
    );

    if (!res.ok) throw new Error(`3x-ui delClient failed: ${res.status}`);

    const body = await res.json();
    if (!body.success) throw new Error(`3x-ui delClient rejected: ${body.msg}`);
}


// ─── Utils ────────────────────────────────────────────────────────────

export function generateClientEmail(username: string, startDate: string): string {
    const cleanUser = username.toLowerCase().replace(/[^a-z0-9]/g, "");
    const suffix = Math.random().toString(36).substring(2, 6);
    return `${cleanUser}-${startDate}-${suffix}`;
}