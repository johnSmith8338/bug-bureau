import { Component, effect, signal } from '@angular/core';
import { BugForm } from './components/bug-form/bug-form';
import { BugTable } from './components/bug-table/bug-table';
import { BugBoard } from './components/bug-board/bug-board';
import { Tabs, TabContent, TabList, TabPanel, Tab } from '@angular/aria/tabs';
import { BugStatistics } from './components/bug-statistics/bug-statistics';

type BugTabs = 'table' | 'board' | 'statistics';

@Component({
  selector: 'app-root',
  imports: [
    BugForm,
    BugTable,
    BugBoard,
    Tabs,
    TabContent,
    TabList,
    TabPanel,
    Tab,
    BugStatistics
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('bug-bureau');

  protected readonly tab = signal<BugTabs | undefined>(this.load());

  constructor() {
    effect(() => {
      localStorage.setItem('bug-tab-active', this.tab() ?? 'table');
    })
  }

  private load(): BugTabs {
    const saved = localStorage.getItem('bug-tab-active');
    return saved === 'board' || saved === 'statistics' ? saved : 'table';
  }
}
