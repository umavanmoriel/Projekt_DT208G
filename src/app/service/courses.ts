import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Course } from '../model/course';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Courses {

  private url:string = 'https://matdah.github.io/DT208G---Programmering-i-TypeScript/Moment%205%20-%20Projekt/miun_courses.json';
  
  constructor(private http: HttpClient) {}

  getCourse(): Observable<Course[]> {
    return this.http.get<Course[]>(this.url);
  }

}
