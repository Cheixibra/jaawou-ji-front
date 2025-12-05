import { Component } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink
  ],
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  formData = {
    email: '',
    password: ''
  };

  constructor(private authService: AuthService, private router: Router) { }

  onSubmit() {
    this.authService.login(this.formData).subscribe({
      next: (response) => {
        console.log('Réponse complète : ', response);

        localStorage.setItem('access_token', response.access_token);

        if (response.user && response.user.role === 'admin') {
          alert('Connexion réussie en tant qu\'admin !');
          this.router.navigate(['/dashboard']);
        } else if (response.user && response.user.role === 'client') {
          alert('Connexion réussie en tant que client !');
          this.router.navigate(['/homepage']);
        } else {
          alert('Rôle inconnu. Redirection par défaut.');
          this.router.navigate(['/homepage']);
        }
      },
      error: (err) => {
        console.error('Erreur : ', err);
        alert('Erreur de connexion. Veuillez vérifier vos informations.');
      }
    });
  }


}
