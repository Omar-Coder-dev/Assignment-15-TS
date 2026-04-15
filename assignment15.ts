// Part A - 1. Base Class – User
class User {
    public id: number;
    public name: string;
    public email: string;
    private password: string;
    protected phone: string;
    private age: number;
    public notebooks: NoteBook[] = []; // Part A - 5. Aggregation

    constructor(id: number, name: string, email: string, password: string, phone: string, age: number) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;
        if (age < 18 || age > 60) {
            throw new Error("Age must be between 18 and 60");
        }
        this.age = age;
    }

    public displayInfo(): void {
        console.log(`ID: ${this.id}, Name: ${this.name}, Email: ${this.email}, Age: ${this.age}`);
    }

    public addNotebook(notebook: NoteBook): void {
        this.notebooks.push(notebook);
    }
}

// Part A - 2. Inheritance – Admin User
class Admin extends User {
    constructor(id: number, name: string, email: string, password: string, phone: string, age: number) {
        super(id, name, email, password, phone, age);
    }

    public manageNotes(): void {
        console.log("Admin is performing note management tasks.");
    }
}

// Part A - 3. Class – Note & 6. Association (Note and User)
class Note {
    public id: number;
    public title: string;
    public content: string;
    public userID: User; // Association: Note has a reference to a User

    constructor(id: number, title: string, content: string, userID: User) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.userID = userID;
    }

    public preview(): string {
        return this.content.substring(0, 15) + "...";
    }
}

// Part A - 4. Composition – NoteBook and Notes
class NoteBook {
    private notes: Note[] = [];

    public addNote(note: Note): void {
        this.notes.push(note);
    }

    public removeNote(noteId: number): void {
        this.notes = this.notes.filter(n => n.id !== noteId);
    }
}

// Part A - 7. Generics – Data Storage
class DataStorage<T> {
    private items: T[] = [];

    public addItem(item: T): void {
        this.items.push(item);
    }

    public removeItem(item: T): void {
        this.items = this.items.filter(i => i !== item);
    }

    public getAllItems(): T[] {
        return this.items;
    }
}