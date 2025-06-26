import { Component} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { ExpCardComponent } from '../../components/exp-card/exp-card.component';
import { environment } from '../../../environments/environment';
import {
  trigger,
  transition,
  style,
  animate,
} from '@angular/animations';



@Component({
  selector: 'app-home',
  imports: [RouterLink, CommonModule, MatIconModule, ExpCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  animations: [
    trigger('slideAnimation', [
      transition(':increment', [
        style({ transform: 'translateX(100%)', opacity: 0 }),
        animate('600ms cubic-bezier(0.25, 0.8, 0.25, 1)', style({ transform: 'translateX(0)', opacity: 1 }))
      ]),
      transition(':decrement', [
        style({ transform: 'translateX(-100%)', opacity: 0 }),
        animate('600ms cubic-bezier(0.25, 0.8, 0.25, 1)', style({ transform: 'translateX(0)', opacity: 1 }))
      ]),
    ])
  ]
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
  atStart = true;
  atEnd = false;


  experiences = [
    {
      company: 'assets/company/mcsam_logo.svg',
      role: 'Jr. Backend Developer',
      duration: 'Oct 2022 - Nov 2024',
      description: `Developed applications and SDKs using REST APIs and microservices with Django, Flutter, and Flask. Deployed to AWS and collaborated with teams for seamless development and deployment.`,
    },
    {
      data: "empty",
    }
  ];

  activeIndex = 0;
  intervalId: any;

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
    this.intervalId = setInterval(() => this.nextCard(), 4000);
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

  openResume() {
    window.open(environment.resumeUrl, '_blank');
  }
  nextCard() {
    if (this.activeIndex < this.experiences.length - 1) {
      this.activeIndex++;
    } else {
      this.activeIndex = 0;
    }
  }

  prevCard() {
    if (this.activeIndex > 0) {
      this.activeIndex--;
    } else {
      this.activeIndex = this.experiences.length - 1;
    }
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
  }

}
