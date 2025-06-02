import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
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

ngOnInit() {
  this.typeText();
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
}
