import { Component, computed, inject } from '@angular/core';
import { BugStore, Status, STATUS_LABELS } from '../../services/bug-store';

@Component({
  imports: [],
  selector: 'app-bug-statistics',
  styleUrl: './bug-statistics.scss',
  templateUrl: './bug-statistics.html',
})
export class BugStatistics {
  protected readonly store = inject(BugStore);

  protected readonly statusStats = computed(() => {
    const groups = this.store.byStatus();

    return (Object.keys(STATUS_LABELS) as Status[]).map(status => ({
      status,
      label: STATUS_LABELS[status],
      count: groups[status].length,
    }))
  })
}
