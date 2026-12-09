// The Worker's entry: TanStack Start's default handler. (This file used to be
// the platform's managed error-capture entry; those hooks are gone.)
import { createStartHandler, defaultStreamHandler } from "@tanstack/react-start/server";

export default { fetch: createStartHandler(defaultStreamHandler) };
