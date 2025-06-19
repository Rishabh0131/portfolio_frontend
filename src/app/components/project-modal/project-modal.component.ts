import { Component, Input, Output, EventEmitter  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-project-modal',
  imports: [CommonModule, MatIconModule],
  templateUrl: './project-modal.component.html',
  styleUrl: './project-modal.component.scss'
})
export class ProjectModalComponent {

  @Input() project: any;
  @Output() close = new EventEmitter<void>();

  onClose() {
    this.close.emit();
  }
}
