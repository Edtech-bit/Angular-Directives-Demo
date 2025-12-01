import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-directives',
  imports: [FormsModule],
  templateUrl: './directives.html',
  styleUrl: './directives.css',
})
export class Directives {
  isStaticNoteVisible: boolean = true;
  isNoteVisible: boolean = true;
  isParagraphVisible: boolean = true;

  showNote() {
    this.isNoteVisible = true;
  }

  hideNote() {
    this.isNoteVisible = false;
  }

  toggleNote() {
    this.isParagraphVisible = !this.isParagraphVisible;
  }

  monthNameStatic: string = "Jan";
  monthNameDynamic: string = "Jan";


  cityList: string[] = ['Tokyo', 'Paris', 'London', 'Sydney', 'Toronto'];

  employeeList: any[] = [
    { employeeName: 'Alice Johnson', department: 'Computer Science', isActive: true },
    { employeeName: 'Brian Lee', department: 'Mathematics', isActive: true },
    { employeeName: 'Carla Gomez', department: 'Biology', isActive: false },
    { employeeName: 'Daniel Kim', department: 'History', isActive: true }
  ];
}
