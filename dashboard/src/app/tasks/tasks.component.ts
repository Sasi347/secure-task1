import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-tasks',
  template: `
    <button (click)="create()">Add Task</button>
    <div *ngFor="let t of tasks">{{ t.title }}</div>
  `,
})
export class TasksComponent {
  tasks: any[] = [];

  constructor(private http: HttpClient) {
    this.load();
  }

  load() {
    this.http.get<any[]>('http://localhost:3000/tasks').subscribe(r => this.tasks = r);
  }

  create() {
    this.http.post('http://localhost:3000/tasks', { title: 'Task', category: 'Work' })
      .subscribe(() => this.load());
  }
}