import { Component, } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-home',
  imports: [RouterLink, CommonModule, MatIconModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  roles: string[] = ['Backend Engineer', 'Frontend Engineer', 'DevOps Engineer', 'Software Engineer', 'Engineerrr !'];
  displayText: string = '';
  currentRoleIndex = 0;
  charIndex = 0;
  isDeleting = false;
  typingSpeed = 100;
  pauseAfterTyped = 1000;
  pauseAfterDelete = 500;

 experiences = [
  {
    role: 'Jr. Backend Developer',
    company: 'MCSAM',
    duration: 'Oct 2020 - Nov 2024',
    description: `Developed applications and SDKs using REST APIs and microservices with Django, Flutter, and Flask. Deployed to AWS and collaborated with teams for seamless development and deployment.`,
  },
  {
    role: '',
    company: 'Waiting for you',
    duration: '',
    description: '',
  },
];

  currentSlide = 0;
  slideInterval: any;

  skillGroups = [
    {
      category: 'Languages',
      skills: [
        { name: 'Python', level: 95 },
        { name: 'TypeScript', level: 80 },
        { name: 'SQL', level: 90 }
      ]
    },
    {
      category: 'Frameworks & Libraries',
      skills: [
        { name: 'Angular', level: 85 },
        { name: 'FastAPI', level: 80 },
        { name: 'Django', level: 70 }
      ]
    },
    {
      category: 'DevOps & Tools',
      skills: [
        { name: 'Docker', level: 85 },
        { name: 'Jenkins', level: 75 },
        { name: 'GCP', level: 70 }
      ]
    }
  ];

  ngOnInit() {
    this.typeText();
    this.startAutoSlide();
  }

  typeText() {
    const currentRole = this.roles[this.currentRoleIndex];

    if (this.isDeleting) {
      this.displayText = currentRole.substring(0, this.charIndex--);
    } else {
      this.displayText = currentRole.substring(0, this.charIndex++);
    }

    let delay = this.typingSpeed;

    if (!this.isDeleting && this.charIndex === currentRole.length + 1) {
      delay = this.pauseAfterTyped;
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.currentRoleIndex = (this.currentRoleIndex + 1) % this.roles.length; // loop
      delay = this.pauseAfterDelete;
    }

    setTimeout(() => this.typeText(), delay);
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.experiences.length;
  }

  prevSlide() {
    this.currentSlide =
      (this.currentSlide - 1 + this.experiences.length) % this.experiences.length;
  }

  startAutoSlide() {
    this.slideInterval = setInterval(() => this.nextSlide(), 5000); // 5 seconds
  }

  ngOnDestroy() {
    clearInterval(this.slideInterval);
  }

}
