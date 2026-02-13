import React from "react";
import "./App.css";

/* ================= BASE CLASS ================= */
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  getRole() {
    return "Person";
  }

  getGreeting() {
    return `Hello, my name is ${this.name}.`;
  }
}

/* ================= STUDENT CLASS ================= */
class Student extends Person {
  constructor(name, age, course) {
    super(name, age);
    this.course = course;
  }

  getRole() {
    return "Student";
  }

  getGreeting() {
    return `Hi, I'm ${this.name} and I'm studying ${this.course}.`;
  }
}

/* ================= TEACHER CLASS ================= */
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  getRole() {
    return "Teacher";
  }

  getGreeting() {
    return `Good day! I'm ${this.name}, and I teach ${this.subject}.`;
  }
}

/* ================= REACT COMPONENT ================= */
function App() {
  const people = [
    new Person("Alex Johnson", 30),
    new Student("Emma Watson", 20, "Computer Science"),
    new Student("Liam Brown", 22, "Information Technology"),
    new Teacher("Sophia Smith", 40, "Mathematics"),
  ];

  return (
    <div className="container">
      <h1>Person Class Hierarchy</h1>

      {people.map((person, index) => (
        <div key={index} className="card">
          <h2>
            {person.name} ({person.getRole()})
          </h2>
          <p><strong>Age:</strong> {person.age}</p>

          {/* Show course or subject only if exists */}
          {person.course && (
            <p><strong>Course:</strong> {person.course}</p>
          )}

          {person.subject && (
            <p><strong>Subject:</strong> {person.subject}</p>
          )}

          <p className="greeting">{person.getGreeting()}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
