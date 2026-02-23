// 1. Define the Student Interface
// Properties: id (number), name (string), scores (number array), isActive (boolean)
interface Student {
  // TODO: Add properties here
  id: number;
  name: string;
  scores: number[];
  isActive: boolean;
}

const students: Student[] = [
  { id: 1, name: "Alice", scores: [85, 90, 92], isActive: true },
  { id: 2, name: "Bob", scores: [60, 58, 65], isActive: true },
  { id: 3, name: "Charlie", scores: [95, 100, 98], isActive: false }, // Inactive
  { id: 4, name: "Diana", scores: [70, 72, 68], isActive: true },
];

// 2. Create the function
function getPassingActiveStudents(studentList: Student[]): string[] {
  // TODO:
  // 1. Filter for active students.
  let activeStudents: Student[] = [];
  // activeStudents = studentList.map((x) => x.isActive == true);

  // 2. Calculate average score for each.
  // 3. Filter for average >= 70.
  // 4. Return an array of their names.

  return []; // Placeholder
}

// Test
console.log(getPassingActiveStudents(students));
// Expected Output: ["Alice", "Diana"]
