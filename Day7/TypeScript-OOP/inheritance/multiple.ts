// ================= MULTIPLE INHERITANCE =================
// A TypeScript class can extend only ONE class,
// but it can implement MANY interfaces. That is how we get multiple inheritance.

export {}; // makes this file a module so class names don't clash with other files

// ---------- Diagram 1: SmartPhone -> Camera and MusicPlayer ----------

interface Camera {
    takePhoto(): void;
    recordVideo(): void;
}

interface MusicPlayer {
    playMusic(): void;
    stopMusic(): void;
}

class SmartPhone implements Camera, MusicPlayer {
    brand: string;

    constructor(brand: string) {
        this.brand = brand;
    }

    makeCall(): void {
        console.log(`${this.brand} phone is making a call...`);
    }

    takePhoto(): void {
        console.log(`${this.brand} camera clicked a photo.`);
    }

    recordVideo(): void {
        console.log(`${this.brand} camera is recording a video.`);
    }

    playMusic(): void {
        console.log(`${this.brand} music player is playing a song.`);
    }

    stopMusic(): void {
        console.log(`${this.brand} music player stopped.`);
    }
}

// ---------- Diagram 2: Payment -> Printable and Refundable ----------

interface Printable {
    printReceipt(): void;
}

interface Refundable {
    processRefund(): void;
}

class Payment implements Printable, Refundable {
    amount: number;
    transactionId: string;

    constructor(amount: number, transactionId: string) {
        this.amount = amount;
        this.transactionId = transactionId;
    }

    makePayment(): void {
        console.log(`Payment of Rs.${this.amount} done. Transaction ID: ${this.transactionId}`);
    }

    printReceipt(): void {
        console.log(`Receipt -> Transaction: ${this.transactionId}, Amount: Rs.${this.amount}`);
    }

    processRefund(): void {
        console.log(`Refund of Rs.${this.amount} processed for transaction ${this.transactionId}.`);
    }
}

// ================= OBJECTS =================
console.log("===== Multiple Inheritance (using interfaces) =====");

console.log("Diagram 1: SmartPhone");
const phone = new SmartPhone("Samsung");
phone.makeCall();
phone.takePhoto();
phone.recordVideo();
phone.playMusic();
phone.stopMusic();

console.log("---");
console.log("Diagram 2: Payment");
const payment = new Payment(2500, "TXN10045");
payment.makePayment();
payment.printReceipt();
payment.processRefund();
