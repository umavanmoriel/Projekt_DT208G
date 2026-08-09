import { Component, OnInit } from '@angular/core';
import { Course } from '../model/course';
import { Courses } from '../service/courses';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-startpage',
  imports: [CommonModule],
  templateUrl: './startpage.html',
  styleUrl: './startpage.css',
})
export class Startpage implements OnInit {
  courseList: Course[] = [];
  constructor(private courses : Courses) {}

  ngOnInit() {
    this.courses.getCourse().subscribe(data => {
      this.courseList = data;
    })
  }
}
