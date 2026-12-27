import { Component, computed, signal } from '@angular/core';

interface Day {
  date: Date;
  key: string;
  inMonth: boolean;
  isToday: boolean;
}

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.html',
  styleUrl: './calendar.scss',
})
export class Calendar {
  readonly weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  // Sempre o dia 1 do mês exibido
  private readonly month = signal(firstDay(new Date()));

  readonly title = computed(() =>
    new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(this.month()),
  );

  // 6 semanas, começando no domingo
  readonly days = computed<Day[]>(() => {
    const current = this.month();
    const year = current.getFullYear();
    const month = current.getMonth();
    const offset = current.getDay();
    const today = new Date().toDateString();

    return Array.from({ length: 42 }, (_, i) => {
      const date = new Date(year, month, 1 - offset + i);
      return {
        date,
        key: date.toDateString(),
        inMonth: date.getMonth() === month,
        isToday: date.toDateString() === today,
      };
    });
  });

  changeMonth(step: number): void {
    this.month.update((d) => new Date(d.getFullYear(), d.getMonth() + step, 1));
  }

  goToToday(): void {
    this.month.set(firstDay(new Date()));
  }
}

function firstDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}