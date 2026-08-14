import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LocalStorage {

    constructor() { }


  saveCourses(courses: any[]): void {
    localStorage.setItem('savedCourses', JSON.stringify(courses));
  }


  getCourses(): any[] {
    const data = localStorage.getItem('savedCourses');
    return data ? JSON.parse(data) : [];
  }

  clearCourses(): void {
    localStorage.removeItem('savedCourses');
  }
}
