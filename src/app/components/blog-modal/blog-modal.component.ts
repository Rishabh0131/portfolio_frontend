import { Component, Input, Output, EventEmitter  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-blog-modal',
  imports: [CommonModule, MatIconModule],
  templateUrl: './blog-modal.component.html',
  styleUrl: './blog-modal.component.scss'
})
export class BlogModalComponent {

  @Input() blog: any;
  @Output() close = new EventEmitter<void>();

  onClose() {
    this.close.emit();
  }
}
