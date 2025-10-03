function calculateGrade() {
  let total = 0;
  let subjects = 5;
  for (let i = 1; i <= subjects; i++) {
    let mark = parseFloat(prompt(`Enter marks for subject ${i}:`));
    total += mark;
  }
  let average = total / subjects;
  let grade = "";
  if (average >= 90) {
    grade = "A+";
  } else if (average >= 80) {
    grade = "A";
  } else if (average >= 70) {
    grade = "B";
  } else if (average >= 60) {
    grade = "C";
  } else if (average >= 50) {
    grade = "D";
  } else {
    grade = "F";
  }
  alert("Total Marks: " + total + 
            "\nAverage: " + average+ 
            "\nGrade: " + grade);
}
