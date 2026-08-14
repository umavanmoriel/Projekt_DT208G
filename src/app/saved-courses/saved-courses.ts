import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LocalStorage } from '../service/local-storage';
import { Course } from '../model/course';

@Component({
  selector: 'app-saved-courses',
  imports: [CommonModule],
  templateUrl: './saved-courses.html',
  styleUrl: './saved-courses.css',
})
export class SavedCourses implements OnInit {

  savedCourses: Course[] = [];

  constructor(private localStorage: LocalStorage) {}

  ngOnInit() {
    this.savedCourses = this.localStorage.getCourses();
  }


  removeCourse(courseCode: string): void {
    this.savedCourses = this.savedCourses.filter(c => c.courseCode !== courseCode);
    this.localStorage.saveCourses(this.savedCourses);
    console.log(' Kurs borttagen:', courseCode);
  }

  clearAll(): void {
    this.savedCourses = [];
    this.localStorage.clearCourses();
    console.log(' Alla kurser borttagna');
  }

  getTotalPoints(): number {
    return this.savedCourses.reduce((total, course) => total + course.points, 0);
  }
}
