import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Home } from './pages/home/home';
import { SubmitEnquiry } from './pages/submit-enquiry/submit-enquiry';
import { EnquiryList } from './pages/enquiry-list/enquiry-list';

export const routes: Routes = [
  {
    path:'',
    redirectTo:'home',
    pathMatch:'full'

  },
  {
    path:'login',
    component:Login
  },
  {
    path:'home',
    component:Home
  },
  {
    path:'submit-enquiry',
    component:SubmitEnquiry
  },
  {
    path:'enquiry-list',
    component:EnquiryList
  }
];
