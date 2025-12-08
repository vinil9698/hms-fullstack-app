import { Routes } from '@angular/router';
import { LandingpageComponent } from './components/landingpage/landingpage.component';
import { PagenotfoundComponent } from './components/pagenotfound/pagenotfound.component';

export const routes: Routes = [
    {
        path: 'landingpage', component: LandingpageComponent
    },
    {
        path: '', pathMatch: 'full', redirectTo: 'landingpage'
    },
    {
        path: '**', component: PagenotfoundComponent
    }
];
