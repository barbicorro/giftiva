import { BlockList, isIPv4, isIPv6 } from "node:net";

/** Redes privadas y reservadas, según el registro de IANA. */
const RESERVED_V4 = [
  ["0.0.0.0", 8],
  ["10.0.0.0", 8],
  ["100.64.0.0", 10],
  ["127.0.0.0", 8],
  ["169.254.0.0", 16],
  ["172.16.0.0", 12],
  ["192.0.0.0", 24],
  ["192.0.2.0", 24],
  ["192.168.0.0", 16],
  ["198.18.0.0", 15],
  ["198.51.100.0", 24],
  ["203.0.113.0", 24],
  ["224.0.0.0", 3],
] as const;

/** Dentro de lo público, los rangos que esconden una dirección IPv4 o son de ejemplo. */
const RESERVED_V6 = [
  ["2001::", 23],
  ["2001:db8::", 32],
  ["2002::", 16],
] as const;

const reserved = new BlockList();
for (const [network, prefix] of RESERVED_V4) {
  reserved.addSubnet(network, prefix, "ipv4");
}
for (const [network, prefix] of RESERVED_V6) {
  reserved.addSubnet(network, prefix, "ipv6");
}

/** En IPv6, todo lo público empieza así. */
const publicV6 = new BlockList();
publicV6.addSubnet("2000::", 3, "ipv6");

/** Falso para una red privada, el propio servidor o algo que no es una IP. */
export function isPublicAddress(address: string): boolean {
  if (isIPv4(address)) return !reserved.check(address, "ipv4");
  if (!isIPv6(address)) return false;
  return publicV6.check(address, "ipv6") && !reserved.check(address, "ipv6");
}
