import { Component, inject } from '@angular/core';
import { BugStore, Status } from '../../services/bug-store';
import { CdkDragDrop, CdkDropListGroup, CdkDropList, CdkDrag } from '@angular/cdk/drag-drop';

@Component({
  imports: [CdkDropListGroup, CdkDropList, CdkDrag],
  selector: 'app-bug-board',
  styleUrl: './bug-board.scss',
  templateUrl: './bug-board.html',
})
export class BugBoard {
  protected readonly store = inject(BugStore);

  protected readonly columns: { status: Status; title: string }[] = [
    { status: 'panic', title: 'Паника' },
    { status: 'work', title: 'Чиним' },
    { status: 'feature', title: 'Это фича' },
  ]

  protected drop(event: CdkDragDrop<Status, Status, number>) {
    this.store.move(event.item.data, event.container.data);
  }
}
