function salaryCalculation(perDaySalary, numberOfDays) {
  try {
    return perDaySalarys * numberOfDays;
  } catch (error) {
    console.log("Error Occured");
    console.log(error);
  }
}

let salary = salaryCalculation(3000, 2);
console.log(salary);
