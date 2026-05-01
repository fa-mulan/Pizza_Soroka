import { Routes } from '@angular/router';
import { Menu } from './menu/menu';
import { Basket } from './basket/basket';
import { User } from './user/user';
import { About } from './about/about';
import { ItemPizza } from './menu/item-pizza/item-pizza';
import { Drinks } from './menu/drinks/drinks';


export const routes: Routes = [
    { path: 'menu', component: Menu },
    {
        path: 'menu/:name-id', component: ItemPizza,
    },
    { path: 'basket', component: Basket },
    { path: 'user', component: User },
    { path: 'about', component: About },
    { path: 'drink', component: Drinks }
];
