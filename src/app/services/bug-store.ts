import { computed, effect, Service, signal } from '@angular/core';

export type Priority = 'low' | 'medium' | 'high';

export const PRIORITY_LABELS: Record<Priority, string> = {
    low: 'Подождет',
    medium: 'Неприятно',
    high: 'Подгорает',
}

export type Status = 'panic' | 'work' | 'feature';

export const STATUS_LABELS: Record<Status, string> = {
    panic: 'Паника',
    work: 'Чиним',
    feature: 'Это фича',
}

export interface NewBug {
    title: string;
    description: string;
    priority: Priority;
    hours: number;
    blocker: boolean;
}

export interface Bug extends NewBug {
    id: number;
    status: Status;
}

@Service()
export class BugStore {
    private readonly _bugs = signal<Bug[]>(this.load());

    readonly bugs = this._bugs.asReadonly();

    readonly totalHours = computed(() =>
        this._bugs().reduce((sum, b) => sum + b.hours, 0)
    );

    readonly totalBlockers = computed(() =>
        this._bugs().filter(b => b.blocker).length
    )

    readonly byStatus = computed(() => {
        const bugs = this._bugs();

        return {
            panic: bugs.filter(b => b.status === 'panic'),
            work: bugs.filter(b => b.status === 'work'),
            feature: bugs.filter(b => b.status === 'feature'),
        } satisfies Record<Status, Bug[]>
    })

    constructor() {
        effect(() => {
            localStorage.setItem('bugs', JSON.stringify(this._bugs()));
        })
    }

    add(bug: NewBug) {
        this._bugs.update(list => {
            const id = Math.max(0, ...list.map(b => b.id)) + 1;
            return [...list, { ...bug, id, status: 'panic' as const }];
        })
    }

    remove(id: number) {
        this._bugs.update(list => list.filter(b => b.id !== id));
    }

    move(id: number, status: Status) {
        this._bugs.update(list => list.map(b => (b.id === id ? { ...b, status } : b)));
    }

    private load(): Bug[] {
        try {
            const saved: Bug[] = JSON.parse(localStorage.getItem('bugs') ?? '[]');
            return saved.map(b => ({ ...b, status: b.status ?? 'panic' }));
        } catch {
            return [];
        }
    }
}
