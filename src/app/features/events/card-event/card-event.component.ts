import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Eventy } from '../../../models/eventy';

@Component({
  selector: 'app-card-event',
  templateUrl: './card-event.component.html',
  styleUrl: './card-event.component.css'
})
export class CardEventComponent {

  @Input() e!: Eventy;
  @Input() searchValue!: string;

  @Output() notificationLike = new EventEmitter<Eventy>();
  @Output() notificationDelete = new EventEmitter<Eventy>();
  @Output() notificationBuy = new EventEmitter<Eventy>();

  likeEvent(e: Eventy) {
    this.notificationLike.emit(e);
  }

  nbrPlaceDecr(e: Eventy) {
    this.notificationBuy.emit(e);
  }

  deleteEvent(e: Eventy) {
    this.notificationDelete.emit(e);
  }
}
