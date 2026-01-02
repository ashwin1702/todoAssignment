import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
  ngOnInit(): void {

  }
  form = this.fb.group({
    assignedTo: ['', Validators.required],
    status: [null, Validators.required],
    dueDate: ['', Validators.required],
    priority: [null, Validators.required],
    comments: ['', [Validators.required, Validators.minLength(5)]]
  });
  label: any;
  constructor(
    public fb: FormBuilder,
    public ref: MatDialogRef<TodoFormComponent>,
    @Inject(MAT_DIALOG_DATA) data: any
  ) {
    if (data) this.form.patchValue(data);
    if (data) this.label = 'Edit Task';
    else this.label = 'New Task';
  }

  save() {
    if (this.form.valid) this.ref.close(this.form.value);
  }
}
