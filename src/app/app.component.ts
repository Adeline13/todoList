import { Component, computed, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task, FilterType } from './task.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  tasks = signal<Task[]>(this.loadTasks());
  filter = signal<FilterType>('all');
  newTaskTitle = signal('');

  filteredTasks = computed(() => {
    const tasks = this.tasks();
    const filter = this.filter();

    if (filter === 'active') {
      return tasks.filter(t => !t.completed);
    } else if (filter === 'completed') {
      return tasks.filter(t => t.completed);
    }
    return tasks;
  });

  activeCount = computed(() => this.tasks().filter(t => !t.completed).length);

  constructor() {
    effect(() => {
      localStorage.setItem('tasks', JSON.stringify(this.tasks()));
    });
  }

  private loadTasks(): Task[] {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  }

  addTask() {
    const title = this.newTaskTitle().trim();
    if (title) {
      const newTask: Task = {
        id: Date.now(),
        title,
        completed: false,
        createdAt: new Date()
      };
      this.tasks.update(tasks => [newTask, ...tasks]);
      this.newTaskTitle.set('');
    }
  }

  toggleTask(id: number) {
    this.tasks.update(tasks => 
      tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    );
  }

  deleteTask(id: number) {
    this.tasks.update(tasks => tasks.filter(t => t.id !== id));
  }

  setFilter(filter: FilterType) {
    this.filter.set(filter);
  }

  clearCompleted() {
    this.tasks.update(tasks => tasks.filter(t => !t.completed));
  }
}
