import CinemaTicketService from "./pairtest/CinemaTicketService.js"
import TicketTypeRequest from "./pairtest/lib/TicketTypeRequest.js"


const ticketService = new CinemaTicketService()

const TICKET_TYPES = {
    CHILD: 'CHILD',
    ADULT: 'ADULT',
    INFANT: 'INFANT'
}

// Request 3 Tickets each type one 
const result = ticketService.purchaseTickets(1, 
    new TicketTypeRequest(TICKET_TYPES.CHILD, 1), 
    new TicketTypeRequest(TICKET_TYPES.ADULT, 1), 
    new TicketTypeRequest(TICKET_TYPES.INFANT, 1))

// output  - { accountId: 1, totalAmount: 40, totalReservedSeats: 2 }
console.log(result)


// Request 15 tickets each type 5
const result2 = ticketService.purchaseTickets(1, 
    new TicketTypeRequest(TICKET_TYPES.CHILD, 5), 
    new TicketTypeRequest(TICKET_TYPES.ADULT, 5), 
    new TicketTypeRequest(TICKET_TYPES.INFANT, 5))

// output  - { accountId: 1, totalAmount: 200, totalReservedSeats: 10 }
console.log(result2)