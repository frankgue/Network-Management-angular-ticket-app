import { Component, ElementRef, EventEmitter, input, OnInit, output, Output, ViewChild } from '@angular/core';
import { FormsModule, ReactiveFormsModule  } from "@angular/forms";
import { ButtonComponent } from "../../../shared/button/button.component";
import { ControlComponent } from "../../../shared/control/control.component";
import { Ticket } from '../../../models/ticket.model';

@Component({
  selector: 'app-new-ticket',
  imports: [ButtonComponent, ControlComponent, FormsModule],
  templateUrl: './new-ticket.component.html',
  styleUrl: './new-ticket.component.css'
})
export class NewTicketComponent implements OnInit {

  @ViewChild('ticketForm') ticketForm?: ElementRef<HTMLFormElement> ;

    // @Output() addTicketEvent = new EventEmitter<Ticket>();

    addTicketEvent = output<Ticket>();

    constructor(){}

    ngOnInit(): void {
   
    }


    onSubmit(title: string, ticketText: string) {
      console.log(ticketText);
      console.log(title);
      this.addTicketEvent.emit({
        id: new Date().getTime().toString(),
        title: title,
        request: ticketText,
        status: 'open'
      });
      this.ticketForm?.nativeElement.reset()
    }

}
