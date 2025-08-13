import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Todo App';
  todos: Todo[] = [];
  newTodo = '';
  loading = false;
  error = '';

  private apiUrl = '/api';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadTodos();
  }

  loadTodos() {
    this.loading = true;
    this.error = '';
    this.http.get<Todo[]>(`${this.apiUrl}/todos`).subscribe({
      next: (todos) => {
        this.todos = todos;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load todos';
        this.loading = false;
        console.error(err);
      }
    });
  }

  addTodo() {
    if (!this.newTodo.trim()) return;

    const todo = {
      title: this.newTodo.trim(),
      completed: false
    };

    this.http.post<Todo>(`${this.apiUrl}/todos`, todo).subscribe({
      next: (newTodo) => {
        this.todos.push(newTodo);
        this.newTodo = '';
      },
      error: (err) => {
        this.error = 'Failed to add todo';
        console.error(err);
      }
    });
  }

  toggleTodo(todo: Todo) {
    const updatedTodo = { ...todo, completed: !todo.completed };
    
    this.http.put<Todo>(`${this.apiUrl}/todos/${todo.id}`, updatedTodo).subscribe({
      next: (updated) => {
        const index = this.todos.findIndex(t => t.id === todo.id);
        if (index !== -1) {
          this.todos[index] = updated;
        }
      },
      error: (err) => {
        this.error = 'Failed to update todo';
        console.error(err);
      }
    });
  }

  deleteTodo(id: string) {
    this.http.delete(`${this.apiUrl}/todos/${id}`).subscribe({
      next: () => {
        this.todos = this.todos.filter(todo => todo.id !== id);
      },
      error: (err) => {
        this.error = 'Failed to delete todo';
        console.error(err);
      }
    });
  }
}
