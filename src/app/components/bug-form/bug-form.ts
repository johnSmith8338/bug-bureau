import { Component, inject, signal } from '@angular/core';
import { form, FormField, maxLength, min, required } from '@angular/forms/signals';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { BugStore, NewBug } from '../../services/bug-store';

const emptyBug = (): NewBug => ({
  title: '',
  description: '',
  priority: 'medium',
  hours: 1,
  blocker: false,
});

@Component({
  selector: 'app-bug-form',
  imports: [
    FormField,
    MatButtonModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
  ],
  templateUrl: './bug-form.html',
  styleUrl: './bug-form.scss',
})
export class BugForm {
  private readonly store = inject(BugStore);

  protected readonly model = signal(emptyBug());

  protected readonly bugForm = form(this.model, (path) => {
    required(path.title, { message: 'У бага должно быть имя' });
    maxLength(path.title, 60, { message: 'Это название, а не мемуары' });
    required(path.description, {
      message: 'Блокер без описания - это просто крик в пустоту, ленивая жопа',
      when: ({ valueOf }) => valueOf(path.blocker),
    });
    min(path.hours, 1, { message: 'Меньше часа? Оптимист' });
  });

  protected save(event: Event) {
    event.preventDefault();
    if (this.bugForm().invalid()) return;

    this.store.add(this.model());
    this.bugForm().reset(emptyBug());
  }
}
