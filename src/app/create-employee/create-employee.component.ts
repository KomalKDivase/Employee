import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Employee } from '../employee';
import { EmployeeService } from '../employee.service';

@Component({
  selector: 'app-create-employee',
  standalone: false,
  templateUrl: './create-employee.component.html',
  styleUrl: './create-employee.component.css'
})
export class CreateEmployeeComponent {

  employee:Employee=new Employee();

   constructor(private employeeService:EmployeeService, private route:Router){

   }
 
  onSubmit(){
    this.addEmployee();
    console.log(this.employee);
  }

  addEmployee(){
    this.employeeService.createEmployee(this.employee).subscribe(data=>{
      this.goToEmployeeList();
      console.log(data);
    })
  }

  goToEmployeeList(){
    this.route.navigate(['/employees']);
  }

}
