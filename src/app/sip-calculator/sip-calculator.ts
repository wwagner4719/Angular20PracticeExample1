import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sip-calculator',
  imports: [FormsModule],
  templateUrl: './sip-calculator.html',
  styleUrl: './sip-calculator.css',
})
export class SipCalculator {
  title: string = 'SIP Returns Calculator';

  //Input parameters
  monthlyAmount: number = 5000;
  investmentPeriod: number = 10; //in years
  expectedReturnRate: number = 12; //percentage

  fundName: string | null = null;

  //Calculated results
  totalInvestment: number = 0;
  maturityAmount: number = 0; //Simplified calculation for now
  estimatedReturns: number = 0;

  constructor() {
    this.calculateReturns();
  }

  buttonToolTip: string = 'Click to recaluclate with correct values';

  calclulateYearlyInvestment(): number {
    return this.monthlyAmount * 12;
  }

  calculateReturns(): void {
    this.totalInvestment = this.monthlyAmount * 12 * this.investmentPeriod;
    const monthlyRate = this.expectedReturnRate / 12 / 100;
    const months = this.investmentPeriod * 12;

    // using compound interest
    const compoundFactor = Math.pow(1 + monthlyRate, months);
    this.maturityAmount = Math.round(
      this.monthlyAmount * ((compoundFactor - 1) / monthlyRate) * (1 + monthlyRate),
    );

    this.estimatedReturns = this.maturityAmount - this.totalInvestment;
  }

  onPeriodComplete(event: Event): void {
    console.log('Change event fired');
  }

  //Property for tracking currently editing field
  currentlyEditing: string = '';

  onFieldFocus(fieldName: string): void {
    this.currentlyEditing = fieldName;
  }

  onFieldBlur(): void {
    this.currentlyEditing = '';
  }
}
