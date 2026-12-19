/**
 * Strict localhost (127.0.0.1) network binding & WebSocket Origin allow-list.
 */

export const REQUIRED_LOCALHOST = '127.0.0.1' as const;

export function assertLocalhostHost(host: string | undefined): '127.0.0.1' {
  const effective = (host ?? REQUIRED_LOCALHOST).trim();
  if (effective !== REQUIRED_LOCALHOST) {
    throw new Error(
      `Security policy violation: FluentForge must bind strictly to 127.0.0.1 (received HOST="${effective}"). Refusing to start on non-loopback or wildcard interface.`,
    );
  }
  return REQUIRED_LOCALHOST;
}

export function isAllowedLocalOrigin(origin: string | undefined, serverPort?: number): boolean {
  if (!origin) return false;
  const allowed = new Set<string>(['http://127.0.0.1:5173', 'http://127.0.0.1:4321']);
  if (serverPort && Number.isInteger(serverPort) && serverPort > 0) {
    allowed.add(`http://127.0.0.1:${serverPort}`);
  }
  return allowed.has(origin);
}
