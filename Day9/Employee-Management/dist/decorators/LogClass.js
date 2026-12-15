"use strict";
// ================= CLASS DECORATOR: LogClass =================
// Runs once, when the class is defined (not when objects are created).
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogClass = LogClass;
function LogClass(constructor) {
    console.log(`[LogClass] Class decorated: ${constructor.name}`);
}
