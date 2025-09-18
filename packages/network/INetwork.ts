/** @format */

/** Socket IP address Family */
export type SocketAddressFamily = "IPv4" | "IPv6";

/** Socket Addresss */
export interface ISocketAddress {
    /** IP address */
    address: string;
    /** IP port */
    port: number;
}
