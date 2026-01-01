import { Component } from '@angular/core';
import { Ticket } from '../../models/ticket.model';
import { NewTicketComponent } from "./new-ticket/new-ticket.component";
import { TicketComponent } from "./ticket/ticket.component";

@Component({
  selector: 'app-tickets',
  imports: [NewTicketComponent, TicketComponent],
  templateUrl: './tickets.component.html',
  styleUrl: './tickets.component.css'
})
export class TicketsComponent {
  tickets: Ticket[] = [];

  

  onAddTicket(newTicket: Ticket){
    console.log('newTicket', newTicket);
    this.tickets.push(newTicket);
    // this.tickets.unshift(newTicket);
  }

  onCloseTicket(id: string){
    this.tickets = this.tickets.map(ticket => {
      if (ticket.id === id) {
        return {...ticket, status: 'closed'};
      }
      return ticket;
    })
  }
}
