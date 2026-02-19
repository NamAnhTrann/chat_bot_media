import { Routes } from '@angular/router';
import { HomePage } from './home-page/home-page';
import { ChatPage } from './chat-page/chat-page';

export const routes: Routes = [
    {path: '', component:HomePage},
    {path: 'chat-page', component:ChatPage}
];
