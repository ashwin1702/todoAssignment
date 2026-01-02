import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Task } from '../../Models/todo-model';
import { TodoService } from '../../Services/todo.service';
import { ConfirmationDialogComponent } from '../confirmation-dialog/confirmation-dialog.component';
import { TodoFormComponent } from '../todo-form/todo-form.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
  ngOnInit(): void {

  }
  displayedColumns = ['select', 'assignedTo', 'status', 'dueDate', 'priority', 'comments', 'actions'];
  dataSource = new MatTableDataSource<Task>();
  selection = new SelectionModel<Task>(true, []);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private service: TodoService,
    private dialog: MatDialog
  ) {
    this.load();
  }

  load() {
    this.dataSource.data = this.service.getTasks();
    this.dataSource.paginator = this.paginator;
  }
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  applyFilter(e: Event) {
    this.dataSource.filter =
      (e.target as HTMLInputElement).value.trim().toLowerCase();
  }

  isAllSelected() {
    return this.selection.selected.length === this.dataSource.data.length;
  }

  toggleAll() {
    this.isAllSelected()
      ? this.selection.clear()
      : this.selection.select(...this.dataSource.data);
  }

  addTask() {
    const ref = this.dialog.open(TodoFormComponent, {
      width: '600px'
    });

    ref.afterClosed().subscribe(result => {
      if (!result) return;

      const newTask: Task = {
        id: Date.now(),
        ...result
      };

      this.dataSource.data = [
        ...this.dataSource.data,
        newTask
      ];
    });
  }


  editTask(task?: Task) {
    const selectedTask = task ?? this.selection.selected[0];
    if (!selectedTask) return;

    const ref = this.dialog.open(TodoFormComponent, {
      width: '600px',
      data: selectedTask
    });

    ref.afterClosed().subscribe(updated => {
      if (!updated) return;

      this.dataSource.data = this.dataSource.data.map(t =>
        t.id === selectedTask.id
          ? { ...selectedTask, ...updated }
          : t
      );

      this.selection.clear();
    });
  }


  deleteTask(task?: Task) {
    const targets = task
      ? [task]
      : this.selection.selected;

    if (targets.length === 0) return;
    let name;
    if(targets.length>1){
      name = targets.length;
    }else{
      name = targets[0]?.assignedTo;
    }
    const ref = this.dialog.open(ConfirmationDialogComponent, {
      width: 'auto',
      data: {
        message: `Do you want to delete ${name} task(s)?`
      }
    });

    ref.afterClosed().subscribe(confirm => {
      if (!confirm) return;

      const ids = targets.map(t => t.id);

      this.dataSource.data = this.dataSource.data.filter(
        t => !ids.includes(t.id)
      );

      this.selection.clear();
    });
  }
}
