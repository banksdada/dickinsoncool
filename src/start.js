import { createStart } from "@tanstack/react-start";

// No middleware. (This file used to install platform request, auth and
// error-reporting middleware; the platform it belonged to is gone.)
export const startInstance = createStart(() => ({}));
