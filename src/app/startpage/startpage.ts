import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Course } from '../model/course';
import { Courses } from '../service/courses';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-startpage',
  imports: [CommonModule, FormsModule],
  templateUrl: './startpage.html',
  styleUrl: './startpage.css',
})
export class Startpage implements OnInit {

  courseList: Course[] = [];
  filteredCourses: Course[] = [];
  filterValue: string = "";
  sortBy: string = "courseName";
  sortDirection: string = "asc";
  selectedSubject: string = "";
  uniqueSubjects: string[] = [];
  isLoading: boolean = true;
  errorMessage: string = "";


  constructor(
    private courses : Courses,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.courses.getCourse().subscribe(data => {
      this.courseList = data;
      this.filteredCourses = data; 

      this.uniqueSubjects = [...new Set(data.map(course => course.subject))].sort();

      this.applyFilter();
      this.isLoading = false;
      this.cdr.detectChanges(); 
    })

        error: (error: any) => {
        console.error('Fel vid hämtning:', error);
        this.errorMessage = 'Kunde inte ladda kurser';
        this.isLoading = false;
        this.cdr.detectChanges();
    }
  }

    applyFilter(): void {
      let filtered = this.courseList.filter((course) => {
      const matchesSearch = course.courseName.toLowerCase().includes(this.filterValue.toLowerCase()) ||
      course.courseCode.toLowerCase().includes(this.filterValue.toLowerCase());

        const matchesSubject = this.selectedSubject ? course.subject === this.selectedSubject : true;
      
        return matchesSearch && matchesSubject;
      });
      

      filtered.sort((a, b) => {
        let valueA, valueB;
        
        if (this.sortBy === "courseCode") {
          valueA = a.courseCode;
          valueB = b.courseCode;
        } else if (this.sortBy === "courseName") {
          valueA = a.courseName;
          valueB = b.courseName;
        } else if (this.sortBy === "subject") {
          valueA = a.subject;
          valueB = b.subject;
        } else {
          valueA = a.progression;
          valueB = b.progression;
        }
        
        if (valueA < valueB) return this.sortDirection === 'asc' ? -1 : 1;
        if (valueA > valueB) return this.sortDirection === 'asc' ? 1 : -1;
        return 0;
      });

      
      
      this.filteredCourses = filtered;
      this.cdr.detectChanges();

  }

  searchIcon : string = "/images/searchIcon.svg";
}
