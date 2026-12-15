// ================= METHOD DECORATOR: LogMethod =================
// Wraps the original method so a message is shown every time it runs.

export function LogMethod(
    target: object,
    methodName: string,
    descriptor: PropertyDescriptor
): PropertyDescriptor {
    const originalMethod = descriptor.value;

    descriptor.value = function (this: unknown, ...args: unknown[]) {
        // Show simple values; show objects as their class name
        const argText = args
            .map(function (arg) {
                if (typeof arg === "object" && arg !== null) {
                    return arg.constructor.name;
                }
                return String(arg);
            })
            .join(", ");

        console.log(`[LogMethod] Executing ${methodName}(${argText})`);
        const result = originalMethod.apply(this, args);
        console.log(`[LogMethod] ${methodName} finished`);
        return result;
    };

    return descriptor;
}
