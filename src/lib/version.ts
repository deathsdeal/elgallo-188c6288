/**
 * Site version, shown small at the bottom of each page. It comes from the
 * "version" field in package.json: raise it with every release.
 */
import { version } from "../../package.json";

export const SITE_VERSION = `v${version}`;
