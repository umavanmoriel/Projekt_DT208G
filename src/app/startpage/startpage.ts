import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Course } from '../model/course';
import { Courses } from '../service/courses';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LocalStorage } from '../service/local-storage';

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
  sortBy: string = ""; 
  sortDirection: string = "asc";
  selectedSubject: string = "";
  uniqueSubjects: string[] = [];
  isLoading: boolean = true;
  errorMessage: string = "";

  savedCourses: Course[] = [];


  constructor(
    private courses : Courses,
    private cdr: ChangeDetectorRef,
    private localStorage: LocalStorage
  ) {}

  ngOnInit() {
    this.savedCourses = this.localStorage.getCourses();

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

      addCourse(course: Course): void {
      const exists = this.savedCourses.some(c => c.courseCode === course.courseCode);
      
      if (!exists) {
        this.savedCourses.push(course);
        this.localStorage.saveCourses(this.savedCourses);
        console.log('Kurs tillagd:', course.courseCode);
      }
    }

    isCourseSaved(courseCode: string): boolean {
      return this.savedCourses.some(c => c.courseCode === courseCode);
 }

 setSortBy(column: string): void {
  if (this.sortBy === column) {
    // Om samma kolumn, ändra riktning
    this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
  } else {
    // Ny kolumn, sätt asc som default
    this.sortBy = column;
    this.sortDirection = 'asc';
  }
  this.applyFilter();
}

 applyFilter(): void {
  let filtered = this.courseList.filter((course) => {
    const matchesSearch = course.courseName.toLowerCase().includes(this.filterValue.toLowerCase()) ||
                          course.courseCode.toLowerCase().includes(this.filterValue.toLowerCase());
    const matchesSubject = this.selectedSubject ? course.subject === this.selectedSubject : true;
    return matchesSearch && matchesSubject;
  });

  // Sortering - använder sortBy och sortDirection
  if (this.sortBy) {
    filtered.sort((a, b) => {
      let valueA, valueB;
      
      if (this.sortBy === "courseCode") {
        valueA = a.courseCode;
        valueB = b.courseCode;
      } else if (this.sortBy === "courseName") {
        valueA = a.courseName;
        valueB = b.courseName;
      } else if (this.sortBy === "points") {
        valueA = a.points;
        valueB = b.points;
      } else if (this.sortBy === "subject") {
        valueA = a.subject;
        valueB = b.subject;
      } else {
        valueA = a.courseName;
        valueB = b.courseName;
      }
      
      if (valueA < valueB) return this.sortDirection === 'asc' ? -1 : 1;
      if (valueA > valueB) return this.sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }

  this.filteredCourses = filtered;
  this.cdr.detectChanges();
}
    clearFilters(): void {
      this.filterValue = "";
      this.selectedSubject = "";
      this.sortBy = "";
      this.applyFilter();
    }

  searchIcon : string = "/images/searchIcon.svg";
}
