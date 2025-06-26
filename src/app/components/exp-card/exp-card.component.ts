import { Component, Input} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-exp-card',
  imports: [CommonModule, MatIconModule],
  templateUrl: './exp-card.component.html',
  styleUrl: './exp-card.component.scss'
})
export class ExpCardComponent {

  @Input() experience: any;

}
