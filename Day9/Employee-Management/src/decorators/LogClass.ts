// ================= CLASS DECORATOR: LogClass =================
// Runs once, when the class is defined (not when objects are created).

export function LogClass(constructor: Function): void {
    console.log(`[LogClass] Class decorated: ${constructor.name}`);
}
