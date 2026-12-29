import { Component, inject } from '@angular/core';
import { BugStore, Priority, PRIORITY_LABELS, Status, STATUS_LABELS } from '../../services/bug-store';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';

@Component({
  imports: [
    MatTableModule,
    MatButtonModule,
  ],
  selector: 'app-bug-table',
  styleUrl: './bug-table.scss',
  templateUrl: './bug-table.html',
})
export class BugTable {
  protected readonly store = inject(BugStore);

  protected readonly columns = ['title', 'priority', 'hours', 'status', 'actions'];

  protected priorityLabels(priority: Priority) {
    return PRIORITY_LABELS[priority];
  }

  protected statusLabels(status: Status) {
    return STATUS_LABELS[status];
  }
}
