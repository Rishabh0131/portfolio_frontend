import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { ProjectModalComponent } from '../../components/project-modal/project-modal.component';
@Component({
  selector: 'app-projects',
  imports: [CommonModule, MatIconModule, ProjectModalComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  projects = [
    {
      cardTitle: 'E-Commerce Custom Print Platform',
      title: 'B2B/B2C E-Commerce Design Customization Platform',
      summary:
        'A platform to design, preview, and order customized apparel with admin control.',
      content: {
        introduction:
          'This platform allows users to upload their designs, place them on apparel like shirts or pants, adjust automatically, and complete orders using a wallet powered by Razorpay. Admins have full backend control with role-based access.',
        tech_stack: {
          frontend: ['Angular'],
          backend: ['Django', 'Microservices (Python)', 'MySQL'],
          cloud: ['AWS S3', 'Lambda', 'SES', 'Queue Services'],
        },
        main_content: [
          'Users upload their custom designs to the platform.',
          'Designs can be placed on apparel (shirts, pants) with auto-adjusted measurements.',
          'Orders are placed after wallet recharge via Razorpay.',
          'Admins access all order details from a custom-built admin panel.',
          'Admins can assign roles with specific privileges to team members.',
          'Backend operations are powered by Django and Python microservices.',
          'Cloud services handle file storage (S3), emails (SES), compute (Lambda), and task queues.',
        ],
      },
      imageUrl: './assets/project/e_comm_pic.jpg',
    },
    {
      cardTitle: 'Engine Test Software',
      title: 'Automated Engine Test Bench Application',
      summary:
        'Desktop software to automate and manage engine testing in manufacturing plants.',
      content: {
        introduction:
          'This desktop application is deployed on engine test benches in a major automotive manufacturing plant. It supports both manual and automatic modes for initiating tests, integrates with hardware components, and manages data collection and result generation.',
        tech_stack: {
          frontend: ['Flutter', 'Dart'],
          backend: ['Django (APIs)', 'Microservices (Python)', 'MySQL'],
          hardware: ['Data Acquisition Module', 'RFID Reader'],
        },
        main_content: [
          'Software installed on local bench systems for engine testing.',
          'Supports Manual mode (manual RFID input) and Auto mode (RFID scan to start test).',
          'Accepts Excel files containing engine test parameters.',
          'Collects sensor data via a microservice from a data acquisition module connected to engine sensors.',
          'Django processes collected data to generate a result Excel sheet.',
          'Generated sheet is uploaded to an internal plant server.',
          'All test data is stored in a local database for future review and traceability.',
        ],
      },
      imageUrl: './assets/project/engine_test.jpg',
    },
    {
      cardTitle: 'Portfolio Site',
      title: 'Responsive and API-driven Developer Portfolio',
      summary:
        'Personal portfolio with backend-driven content and responsive UI.',
      content: {
        introduction:
          'This is a personal portfolio project built to showcase work dynamically through API responses. It uses a modular frontend in Angular and a backend built with FastAPI, making it scalable and easy to maintain.',
        tech_stack: {
          frontend: ['Angular'],
          backend: ['FastAPI (Currently In Progress)', 'MySQL'],
          cloud: ['GCP', 'Docker'],
        },
        main_content: [
          'Angular-based frontend that dynamically renders project and blog data via FastAPI.',
          'Theme switching support (light/dark mode) with user-friendly UI.',
          'Responsive design fully optimized for phones and tablets.',
          'Modular project structure for maintainability and scalability.',
          'Backend fetches and serves data from MySQL to the frontend.',
          'Dockerized setup for easier local development and production deployment.',
          'Hosted and managed on Google Cloud Platform.',
          'Planned CI/CD pipeline integration for future automated deployments.',
        ],
      },
      imageUrl: './assets/project/portfolio.JPG',
    },
    {
      cardTitle: 'Cross-Platform Payment SDKs',
      title: 'Payment SDKs for Web and Desktop Integrations',
      summary:
        'Developed platform-specific SDKs to simplify payment gateway integration.',
      content: {
        introduction:
          'Created and maintained software development kits (SDKs) to integrate a payment gateway across various platforms and languages. These SDKs abstracted complex payment flows, enabling developers to integrate payments with minimal effort.',
        tech_stack: {
          language: ['Python', 'C#'],
        },
        main_content: [
          'Developed SDKs for both web and desktop platforms in multiple programming languages.',
          'Ensured SDKs followed clean, consistent interfaces tailored to each platform’s ecosystem.',
          'Handled security concerns like token generation, signature validation, and encryption.',
          'Maintained compatibility with different framework versions and environments.',
          'Provided thorough documentation and example usage for external developers.',
          'Supported ongoing versioning and backward compatibility.',
        ],
      },
      imageUrl: './assets/project/sdk_img.jpg',
    },
    {
      cardTitle: 'Payment Page Testing',
      title: 'Automation Testing for Payment Methods',
      summary:
        'Automated testing suite for verifying payment flows using Selenium.',
      content: {
        introduction:
          'This tool automates the end-to-end testing of payment methods on a payments page. Built using Flask and Selenium, it simulates real user behavior to validate various payment scenarios and reports results via email.',
        tech_stack: {
          backend: ['Flask', 'Selenium (Python)'],
        },
        main_content: [
          'Used Selenium to simulate user actions across different payment methods.',
          'Built with Flask to trigger and manage test flows from a simple web interface.',
          'Supports running tests on demand or via scheduled triggers.',
          'Captures and logs payment flow outcomes with success/failure reporting.',
          'Sends detailed test result summaries via email to QA or dev teams.',
          'Designed to ensure consistent checkout behavior across environments.',
          'Improves confidence in production readiness of payment integrations.',
        ],
      },
      imageUrl: './assets/project/selenium_py.jpg',
    },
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
