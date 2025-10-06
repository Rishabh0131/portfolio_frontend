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

type SkillLevel = 'Beginner' | 'Intermediate' | 'Proficient' | 'Advanced' | 'Expert';

@Component({
  selector: 'app-home',
  imports: [RouterLink, CommonModule, MatIconModule, ExpCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  animations: [
    trigger('slideAnimation', [
      transition(':increment', [
        style({ transform: 'translateX(100%)', opacity: 0 }),
        animate(
          '600ms cubic-bezier(0.25, 0.8, 0.25, 1)',
          style({ transform: 'translateX(0)', opacity: 1 })
        ),
      ]),
      transition(':decrement', [
        style({ transform: 'translateX(-100%)', opacity: 0 }),
        animate(
          '600ms cubic-bezier(0.25, 0.8, 0.25, 1)',
          style({ transform: 'translateX(0)', opacity: 1 })
        ),
      ]),
    ]),
  ],
})
export class HomeComponent {
  roles: string[] = [
    'Backend Engineer',
    'Frontend Engineer',
    'DevOps Engineer',
    'Software Engineer',
    'Engineerrr !',
  ];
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
      data: 'empty',
    },
  ];

  activeIndex = 0;
  intervalId: any;

  skillGroups = [
    {
      category: 'Languages',
      skills: [
        { name: 'Python', level: 'Advanced' },
        { name: 'SQL', level: 'Proficient' },
        { name: 'TypeScript', level: 'Proficient' },
      ],
    },
    {
      category: 'Frameworks & Libraries',
      skills: [
        { name: 'Django', level: 'Advanced' },
        { name: 'Flask', level: 'Proficient' },
        { name: 'FastAPI', level: 'Intermediate' },
        { name: 'Angular', level: 'Intermediate' },
      ],
    },
    {
      category: 'DevOps & Tools',
      skills: [
        { name: 'Docker', level: 'Intermediate' },
        { name: 'Jenkins', level: 'Beginner' },
        { name: 'AWS', level: 'Intermediate' },
        { name: 'GCP', level: 'Beginner' },
      ],
    },
  ];

  levelWidthMap = {
    Beginner: 30,
    Intermediate: 55,
    Proficient: 65,
    Advanced: 80,
    Expert: 100,
  } as const ;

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

  getBarWidth(level: string): string {
    return (this.levelWidthMap[level as keyof typeof this.levelWidthMap] ?? 0) + '%';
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


