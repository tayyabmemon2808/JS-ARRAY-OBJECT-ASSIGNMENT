// Q1 Create an array containing five country names and display all values.

let countries = [
  " Pakistan ",
  " India ",
  " Bangladesh ",
  " China ",
  " Saudi Arabia ",
];
document.write(countries);

document.write("<br><br>");

// Q2 Create an array of four numbers and display the first and last element.

let number = [10, 20, 30, 40];
document.write(number[0] + " " + number[3]);

document.write("<br><br>");

// Q3 Create an array with three fruit names. Add one more fruit to the list and display the updated array.

let fruits = ["Apple", "Banana", "Mango"];
fruits.push("Orange");
document.write(fruits);

document.write("<br><br>");

// Q4 Create an array of four student names. Remove one name from the list and display the updated array.

let students = ["Ali", "Ahmed", "Bilal", "Hassan"];
students.pop();
document.write(students);

document.write("<br><br>");

// Q5 Create an array of three cities. Insert a new city at the beginning of the array and display the result.

let cities = ["Karachi", "Lahore", "Islamabad"];
cities.unshift("Sukkur");
document.write(cities);

document.write("<br><br>");

// Q6 Create an array of five numbers. Display only the numbers greater than 50.

let digits = [12, 55, 78, 34, 91];
let result = digits.filter((num) => {
  return num > 50;
});
document.write(result);

document.write("<br><br>");

// Q7 Create an array of three numbers. Increase each number by 10 and store the result in a new array. Display the new array.

let sdigits = [10, 20, 30];
let newarr = sdigits.map((num) => {
  return num + 10;
});
document.write(newarr);

document.write("<br><br>");

// Q8 Create two separate arrays of names. Combine them into a single array and display the result.

let name1 = ["Ali", "Ahmed", "Akber"];
let name2 = ["Hasan", "Hassan", "Hussain"];
let Combinenames = name1.concat(name2);
document.write(Combinenames);

document.write("<br><br>");

// Q9 Create an array of five product names. Check whether a specific product exists in the array and display the result.

let products = ["Laptop", "Smartphone", "Headphones", "Smartwatch", "Tablet"];
document.write(products.includes("Tablet"));

document.write("<br><br>");

// Q10 Create an array with three values. Store the first two values into separate variables and display them.

let values = ["Google", "Microsoft", "Daraz"];
let [first, second] = values;
document.write(first + " " + second);

document.write("<br><br>");

// Q11 Create an object representing a student with properties: name, age, and course. Display the student's name.

let firststudent = {
  name: "Tayyab",
  age: 18,
  course: "Web Developement",
};
document.write(firststudent.name);

document.write("<br><br>");

// Q12 Using the same student object, display the student's age using a different property access method.

document.write(firststudent["age"]);

document.write("<br><br>");

// Q13 Create an object representing a book with properties: title, author, and price. Update the price and display it.

let book = {
  title: "Harry Potter",
  author: "J. K. Rowling",
  price: 500,
};
book.price = 800;
document.write(book.price);

document.write("<br><br>");

// Q14 Create an object representing an employee. Add a new property called department and display all details.

let employee = {
  name: "Ahmed",
  age: 25,
  position: "Manager",
};
employee.department = "Sales";
document.write(JSON.stringify(employee));

document.write("<br><br>");

// Q15 Create an object with at least three properties. Remove one property and display the remaining data.

let person = {
  name: "Ali",
  age: 25,
  city: "Sukkur",
};

delete person.city;
document.write(JSON.stringify(person));

document.write("<br><br>");

// Q16 Create an object representing a car with properties: brand, model, and year. Display each value     separately.

let car = {
    brand: "Toyota",
    model: "Corolla",
    year: 2022
};
document.write(car.brand + "<br>");
document.write(car.model + "<br>");
document.write(car.year );

document.write("<br><br>");

// Q17 Create an object where one property name contains a space (for example: "full name").Access and display that property.

let property = {
    "full name": "Iron man",
    age: 25
};

document.write(property["full name"]);

document.write("<br><br>");

// Q18 Consider the following array:
let Students = [
{name: "Ali", age: 20},
{name: "Sara", age: 22}
];

// Write a program to:
// ● Display the name of the first student ● Display the age of the second student


document.write(JSON.stringify(Students[0].name) + "<br>" )
document.write(JSON.stringify(Students[1].age) )

document.write("<br><br>");

// Q19 Using the same students array given below:
// let students = [
// {name: "Ali", age: 20},
// {name: "Sara", age: 22}
// ];

// Add a new student object to the array and display the updated list.

Students.push({name: "Hasnain" , age: 18});
document.write(JSON.stringify(Students));

document.write("<br><br>");



