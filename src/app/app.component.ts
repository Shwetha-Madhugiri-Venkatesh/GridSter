import { Component, OnInit } from '@angular/core';
import { GridListItem, IGridsterOptions } from '@hyperviewhq/angular2gridster';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent{
 // component.ts
widgets= [
  { x: 0, y: 0, w: 2, h: 2 },
  { x: 2, y: 0, w: 2, h: 2},
];

gridsterOptions: IGridsterOptions = {
   lanes: 3, 
  direction: 'vertical',
  floating: false, 
  dragAndDrop: true,
  resizable: true,
  useCSSTransforms: true, 
  responsiveSizes: true,
  responsiveOptions: [
        {
            breakpoint: 'sm',
            lanes: 3
        },
        {
            breakpoint: 'md',
            minWidth: 768,
            lanes: 4,
            dragAndDrop: true,
            resizable: true
        },
        {
            breakpoint: 'lg',
            lanes: 6,
            dragAndDrop: true,
            resizable: true
        },
        {
            breakpoint: 'xl',
            minWidth: 1800,
            lanes: 8,
            dragAndDrop: true,
            resizable: true
        }
    ]
};

}
