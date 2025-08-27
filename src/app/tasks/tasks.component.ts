import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task, Status } from '../models/task';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.scss']
})
export class TasksComponent {
  tasks: Task[] = [];
  q = '';
  statusFilter: Status | '' = '';

  editing: boolean = false;
  form: Task = { title: '', description: '', status: 'TODO', priority: 3 };

  statuses: Status[] = ['TODO', 'DOING', 'DONE'];

  constructor(private api: TaskService) {
    this.load();
  }

  load(): void {
    const filters: { status?: Status; q?: string } = {};
    if (this.statusFilter) filters.status = this.statusFilter;
    if (this.q.trim()) filters.q = this.q.trim();
    this.api.list(filters).subscribe(tasks => (this.tasks = tasks));
  }

  resetForm(): void {
    this.editing = false;
    this.form = { title: '', description: '', status: 'TODO', priority: 3 };
  }

  submit(): void {
    if (!this.form.title?.trim()) return;
    if (this.editing && this.form.id) {
      this.api.update(this.form).subscribe(() => {
        this.resetForm();
        this.load();
      });
    } else {
      this.api.create(this.form).subscribe(() => {
        this.resetForm();
        this.load();
      });
    }
  }

  edit(t: Task): void {
    this.editing = true;
    this.form = { ...t };
  }

  remove(id?: number): void {
    if (!id) return;
    this.api.delete(id).subscribe(() => this.load());
  }

  setStatus(t: Task, s: Status): void {
    if (!t.id || t.status === s) return;
    this.api.changeStatus(t.id, s).subscribe(() => this.load());
  }
}