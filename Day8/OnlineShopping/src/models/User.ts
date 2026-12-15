// ================= ABSTRACT CLASS: User =================
// Abstraction: User cannot be created directly (no "new User()").
// Every child class MUST implement displayRole().

export abstract class User {
    public userId: number;   // public: accessible everywhere
    public name: string;
    protected email: string; // protected: accessible in User and its child classes only

    constructor(userId: number, name: string, email: string) {
        this.userId = userId;
        this.name = name;
        this.email = email;
    }

    // Abstract method: no body here, child classes give their own version
    abstract displayRole(): void;

    // Concrete method: same for every user
    login(): void {
        console.log(`${this.name} logged in successfully (${this.email}).`);
    }
}
