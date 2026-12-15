// ================= PROPERTY DECORATOR: Required =================
// @Required remembers which properties of a class must have a value.
// validateRequired(object) then checks those properties on a real object.

// Class prototype -> list of required property names
const requiredProperties = new Map<object, string[]>();

export function Required(target: object, propertyName: string): void {
    const list = requiredProperties.get(target) || [];
    list.push(propertyName);
    requiredProperties.set(target, list);

    console.log(`[Required] "${propertyName}" is marked as required in ${target.constructor.name}`);
}

// Returns true if every required property has a value.
// Child classes (like Manager) are also checked for their parent's (Employee's) rules.
export function validateRequired(obj: object): boolean {
    let isValid = true;
    let proto = Object.getPrototypeOf(obj);

    while (proto !== null) {
        const fields = requiredProperties.get(proto) || [];

        fields.forEach(function (field) {
            const value = (obj as Record<string, unknown>)[field];

            const isEmpty =
                value === undefined ||
                value === null ||
                (typeof value === "string" && value.trim() === "") ||
                (typeof value === "number" && value <= 0);

            if (isEmpty) {
                console.log(`[Required] Validation failed: "${field}" is required.`);
                isValid = false;
            }
        });

        proto = Object.getPrototypeOf(proto);
    }

    if (isValid) {
        console.log(`[Required] Validation passed for ${obj.constructor.name}.`);
    }
    return isValid;
}
