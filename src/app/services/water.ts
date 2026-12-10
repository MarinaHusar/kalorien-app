import { Injectable, inject } from '@angular/core';
import { UserProfile } from './user-profile';
import { Diary } from './diary';

@Injectable({
  providedIn: 'root',
})
export class Water {
  private profile = inject(UserProfile);
  private diary = inject(Diary);

  amountMl = 0;

  constructor() {
    this.load();
  }

  get goalMl(): number {
    return Math.round((this.profile.weightKg * 30) / 50) * 50;
  }

  add(ml: number): void {
    this.amountMl += ml;
    this.save();
  }

  undo(ml: number): void {
    this.amountMl = Math.max(this.amountMl - ml, 0);
    this.save();
  }

  private get storageKey(): string {
    return 'water-' + this.diary.selectedDate.toLocaleDateString('sv-SE');
  }

  private save(): void {
    localStorage.setItem(this.storageKey, String(this.amountMl));
  }

  load(): void {
    const saved = localStorage.getItem(this.storageKey);
    this.amountMl = saved ? Number(saved) : 0;
  }

  getAmountForLastDays(days: number): { label: string; amountMl: number }[] {
    const result = [];
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const saved = localStorage.getItem('water-' + date.toLocaleDateString('sv-SE'));
      result.push({
        label: date.toLocaleDateString('de-DE', { weekday: 'short' }),
        amountMl: saved ? Number(saved) : 0,
      });
    }
    return result;
  }
}
