
  
  const data = {
    students: [
      { id: 1, name: "Ana", age: 20, courseId: 1 },
      { id: 2, name: "Mark", age: 22, courseId: 2 },
      { id: 3, name: "John", age: 19, courseId: 3 },
      { id: 4, name: "Maria", age: 23, courseId: 4 },
      { id: 5, name: "James", age: 21, courseId: 5 }
    ],
    courses: [
      { id: 1, title: "Computer Science", description: "Study of algorithms, programming, and computing systems.", instructorId: 1 },
      { id: 2, title: "Information Technology", description: "Focus on managing and deploying computer systems and networks.", instructorId: 3 },
      { id: 3, title: "Software Engineering", description: "Application of engineering principles to software development.", instructorId: 1 },
      { id: 4, title: "Data Science", description: "Exploration of data analysis, visualization, and machine learning.", instructorId: 2 },
      { id: 5, title: "Cybersecurity", description: "Protection of systems, networks, and programs from cyber threats.", instructorId: 3 }
    ],
    instructors: [
      { id: 1, name: "John Rey Silverio", subject: "Modern JavaScript & Next.js Prerequisites" },
      { id: 2, name: "Maria Santos", subject: "Data Science Fundamentals" },
      { id: 3, name: "Carlos Dela Cruz", subject: "Cybersecurity and Networks" }
    ]
  };

  
  class Student {
    constructor({id,name,age,courseId}) {
      this.id=id; this.name=name; this.age=age; this.courseId=courseId;
    }
    introduce(courseTitle){ return `Hi, I’m ${this.name}, ${this.age}, enrolled in ${courseTitle}.`; }
  }
  class Instructor {
    constructor({id,name,subject}) { this.id=id; this.name=name; this.subject=subject; }
    teach(){ return `I am ${this.name} and I teach ${this.subject}.`; }
  }
  class Course {
    constructor({id,title,description,instructorId}) { this.id=id; this.title=title; this.description=description; this.instructorId=instructorId; }
  }

  
  function displayAll(){
    const students = data.students.map(s => new Student(s));
    const instructors = data.instructors.map(i => new Instructor(i));
    const courses = data.courses.map(c => new Course(c));

    
    document.getElementById("students-list").innerHTML =
      students.map(s=>{
        const course = courses.find(c=>c.id===s.courseId);
        const highlight = s.age>21 ? "highlight" : "";
        return `<div class="item ${highlight}">${s.name} (${s.age}) - ${course.title}</div>`;
      }).join("");

    
    document.getElementById("courses-list").innerHTML =
      courses.map(c=>`<div class="item"><strong>${c.title}</strong>: ${c.description}</div>`).join("");

   
    document.getElementById("instructors-list").innerHTML =
      instructors.map(i=>`<div class="item">${i.name} - ${i.subject}</div>`).join("");

    const rel = [];
    students.forEach(s=>{
      const course=courses.find(c=>c.id===s.courseId);
      rel.push(`${s.name} → ${course.title} → ${course.description}`);
    });
    courses.forEach(c=>{
      const instr=instructors.find(i=>i.id===c.instructorId);
      rel.push(`${c.title} → Taught by ${instr.name}`);
    });
    document.getElementById("relationships").innerHTML =
      rel.map(r=>`<div class="item">${r}</div>`).join("");
  }

  displayAll();
  