"use strict";
// Part A - 1. Base Class – User
class User {
    id;
    name;
    email;
    password;
    phone;
    age;
    notebooks = []; // Part A - 5. Aggregation
    constructor(id, name, email, password, phone, age) {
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
    displayInfo() {
        console.log(`ID: ${this.id}, Name: ${this.name}, Email: ${this.email}, Age: ${this.age}`);
    }
    addNotebook(notebook) {
        this.notebooks.push(notebook);
    }
}
// Part A - 2. Inheritance – Admin User
class Admin extends User {
    constructor(id, name, email, password, phone, age) {
        super(id, name, email, password, phone, age);
    }
    manageNotes() {
        console.log("Admin is performing note management tasks.");
    }
}
// Part A - 3. Class – Note & 6. Association (Note and User)
class Note {
    id;
    title;
    content;
    userID; // Association: Note has a reference to a User
    constructor(id, title, content, userID) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.userID = userID;
    }
    preview() {
        return this.content.substring(0, 15) + "...";
    }
}
// Part A - 4. Composition – NoteBook and Notes
class NoteBook {
    notes = [];
    addNote(note) {
        this.notes.push(note);
    }
    removeNote(noteId) {
        this.notes = this.notes.filter(n => n.id !== noteId);
    }
}
// Part A - 7. Generics – Data Storage
class DataStorage {
    items = [];
    addItem(item) {
        this.items.push(item);
    }
    removeItem(item) {
        this.items = this.items.filter(i => i !== item);
    }
    getAllItems() {
        return this.items;
    }
}
