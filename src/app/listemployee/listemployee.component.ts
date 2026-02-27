import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Employee } from '../employee';
import { EmployeeService } from '../employee.service';

@Component({
  selector: 'app-listemployee',
  standalone: false,
  templateUrl: './listemployee.component.html',
  styleUrl: './listemployee.component.css'
})
export class ListemployeeComponent {

  employees:Employee[]=[];
 
  constructor(private employeeService:EmployeeService, private router:Router){

  }

  ngOnInit():void{
   this.getEmployees();
    
  }

  private getEmployees(){
    this.employeeService.getEmployeeList().subscribe(data=>{
      this.employees=data;
    })
    
  }

   updateEmployee(id:number){
     
    this.router.navigate(['update-employee',id]);
  }

  viewEmployee(id:number){
    this.router.navigate(['employee-details',id]);

  }

  deleteEmployee(id:number){
    this.employeeService.deleteEmployeeById(id).subscribe(data=>{
      console.log(data);
      this.getEmployees();

    })
  }

  
}
