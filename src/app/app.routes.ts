import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { About } from './about/about';
import { SipCalculator } from './sip-calculator/sip-calculator';
import { Dashboard } from './dashboard/dashboard';

export const routes: Routes = [
  { path: "home", component: Home },
 { path: "about", component: About },
 { path: "contact", component: Contact },
 { path: "sip-calculator", component: SipCalculator },
 {path:"dashboard", component: Dashboard},
 { path: "", redirectTo: "/home", pathMatch: "full" }
];
