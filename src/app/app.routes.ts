import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { DashboardHome } from './pages/dashboard/dashboard-home/dashboard-home';
import { ProductoListComponent } from './pages/productos/producto-list/producto-list.component';
import { SeriesListComponent} from './pages/productos-series/series-list/series-list.component';
import { CategoriaListComponent } from './pages/categorias/categoria-list/categoria-list.component';
import { authGuard } from './guards/auth-guard';
import { MovimientoListComponent } from './pages/movimientos/movimiento-list/movimiento-list.component';
import { UbicacionesService } from './services/ubicaciones.service';

export const routes: Routes = [

  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: LoginComponent },

  {
    path: '',
    component: DashboardComponent,
    canActivate: [authGuard],
    children: [

      // 🔥 Página principal del dashboard
      { path: 'dashboard', component: DashboardHome },

      // 🔥 Productos
      { path: 'productos', component: ProductoListComponent },

      //🔥 productos series

      { path: 'productos-series', component: SeriesListComponent },

      //🔥 Movimientos
      { path: 'movimientos', component: MovimientoListComponent },

       // 🔥 categoriass
      { path: 'categorias', component: CategoriaListComponent },

       //🔥 ubicaciones
      { path: 'ubicaciones', component: UbicacionesService },

      // 🔥 Cuando entra al sistema sin ruta específica
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }

    ]
  },

  { path: '**', redirectTo: 'login' }

];