import { Component, input, output, signal } from '@angular/core';
import { NewTicketComponent } from "../new-ticket/new-ticket.component";
import { Ticket } from '../../../models/ticket.model';

@Component({
  selector: 'app-ticket',
  imports: [ ],
  templateUrl: './ticket.component.html',
  styleUrl: './ticket.component.css'
})
export class TicketComponent {

  data = input.required<Ticket>();
  detailsVisible = signal(false);
  closeTicketEvent = output();

  onToggleDetails(){
    // this.detailsVisible.set(!this.detailsVisible())
    this.detailsVisible.update((wasVisible) => !wasVisible)
  }

  onMarkAsCompleted(){
    this.closeTicketEvent.emit();
  }

}
