import { Component, Input, Output, EventEmitter  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

interface TechStackEntry {
  key: string;
  value: string[];
}

@Component({
  selector: 'app-project-modal',
  imports: [CommonModule, MatIconModule],
  templateUrl: './project-modal.component.html',
  styleUrl: './project-modal.component.scss'
})
export class ProjectModalComponent {

  @Input() project: any;
  @Output() close = new EventEmitter<void>();

  techStackEntries: TechStackEntry[] = [];

  ngOnChanges() {
    if (this.project?.content?.tech_stack) {
      this.techStackEntries = Object.entries(this.project.content.tech_stack).map(
        ([key, value]) => ({
          key,
          value: Array.isArray(value) ? value : []
        })
      );
    } else {
      this.techStackEntries = [];
    }
  }

  onClose() {
    this.close.emit();
  }
}
