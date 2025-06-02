import { Component } from '@angular/core';
import { ThemeService } from '../../services/theme.service';
import { MatToolbar } from '@angular/material/toolbar';

@Component({
  selector: 'app-footer',
  imports: [MatToolbar],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {

  constructor (public themeService: ThemeService) {}
}
