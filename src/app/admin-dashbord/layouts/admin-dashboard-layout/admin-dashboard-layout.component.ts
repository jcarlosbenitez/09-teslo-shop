import { Component, computed, effect, Inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../../auth/services/auth.service';
import { User } from '../../../auth/interfaces/user.interface';
import { toObservable } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-admin-dashboard-layout',
  imports: [RouterOutlet,RouterLink,RouterLinkActive],
  templateUrl: './admin-dashboard-layout.component.html',
})
export class AdminDashboardLayoutComponent {

authService = Inject(AuthService);

//currentUser$ = toObservable(this.authService.user);
// currentUser = this.authService.user;
currentUser = computed(() => this.authService.user());
// User = this.authService.us
constructor() {
  // Se imprime una vez, cuando carga el componente
  effect(() => {
    console.log('👤 currentUser cambió:', this.currentUser());
  });
}

}
