import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { ProjectModalComponent } from '../../components/project-modal/project-modal.component';
@Component({
  selector: 'app-projects',
  imports: [CommonModule, MatIconModule, ProjectModalComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  
  projects = [
    {
      cardTitle: "E-Commerce Custom Print Platform",
      title: "B2B/B2C E-Commerce Design Customization Platform",
      summary: "A platform to design, preview, and order customized apparel with admin control.",
      content: {
        "introduction": "This platform allows users to upload their designs, place them on apparel like shirts or pants, adjust automatically, and complete orders using a wallet powered by Razorpay. Admins have full backend control with role-based access.",
        "tech_stack": {
          "frontend": ["Angular"],
          "backend": ["Django", "Python Microservices"],
          "cloud": ["AWS S3", "Lambda", "SES", "Queue Services"]
        },
        "main_content": [
          "Users upload their custom designs to the platform.",
          "Designs can be placed on apparel (shirts, pants) with auto-adjusted measurements.",
          "Orders are placed after wallet recharge via Razorpay.",
          "Admins access all order details from a custom-built admin panel.",
          "Admins can assign roles with specific privileges to team members.",
          "Backend operations are powered by Django and Python microservices.",
          "Cloud services handle file storage (S3), emails (SES), compute (Lambda), and task queues."
        ]
      },
      imageUrl: "./assets/project/e_comm_pic.jpg"
    },
    { cardTitle: "Projects", title: 'First Post', summary: 'Short summary...', content: 'Full project post content here...', imageUrl: './assets/project/engine_test.JPG' },
    { cardTitle: "Projects", title: 'First Post', summary: 'Short summary...', content: 'Full project post content here...', imageUrl: './assets/pic_1.png' },
    { cardTitle: "Projects", title: 'First Post', summary: 'Short summary...', content: 'Full project post content here...', imageUrl: './assets/pic_1.png' },

    // Add more project objects
  ];

  selectedproject: any = null;
  showModal = false;

  openModal(project: any) {
    this.selectedproject = project;
    this.showModal = true;
    document.body.classList.add('modal-open');
  }

  closeModal() {

    this.selectedproject = null;
    this.showModal = false;
    document.body.classList.remove('modal-open');
  }

}
