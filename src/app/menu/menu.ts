import { Component } from '@angular/core';
import { ItemPizza } from './item-pizza/item-pizza';
import { MenuLeftAside } from './menu-left-aside/menu-left-aside';
import { MenuRightAside } from './menu-right-aside/menu-right-aside';
import { Drinks } from './drinks/drinks';



@Component({
  selector: 'app-menu',
  imports: [ItemPizza, MenuLeftAside, MenuRightAside, Drinks],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {
 
}



