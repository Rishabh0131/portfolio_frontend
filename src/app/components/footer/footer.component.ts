import { Component } from '@angular/core';
import { ThemeService } from '../../services/theme.service';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-footer',
  imports: [CommonModule,MatIconModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {

  constructor (public themeService: ThemeService) {}

  currentYear: number = new Date().getFullYear();

  emailUser = 'arishabh1997';
  emailDomain = 'gmail.com';
  emailHref = `mailto:${this.emailUser}@${this.emailDomain}`; 

  openGit() {
      const gitUrl = 'https://github.com/Rishabh0131/portfolio_frontend'
      window.open(gitUrl, '_blank');
  }
}
