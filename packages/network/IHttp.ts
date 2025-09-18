/** @format */

/**
 * Type of Http request method type
 *
 * @field GET
 * @field POST
 */

export type HttpCallMethod = "GET" | "POST";

/**
 * Http Supported Protocol in csp
 *
 * @http Http1.0 connection without secure
 * @https Http1.0 connection based on secure
 * @http2 Http2.0 connection based on secure
 */
export type HttpProtocol = "http" | "https" | "http2";
