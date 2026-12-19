import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  protected yearsOfExperience: number;
  protected monthsOfExperience: number;

  constructor() {
    const startDate = new Date(2022, 5, 20);
    const today = new Date();

    let years = today.getFullYear() - startDate.getFullYear();
    let months = today.getMonth() - startDate.getMonth();
    const dayDiff = today.getDate() - startDate.getDate();

    if (dayDiff < 0) {
      months--;
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    this.yearsOfExperience = years;
    this.monthsOfExperience = months;
  }
}
