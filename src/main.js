import CinemaTicketService from "./pairtest/CinemaTicketService.js"
import TicketTypeRequest from "./pairtest/lib/TicketTypeRequest.js"


const ticketService = new CinemaTicketService()

const TICKET_TYPES = {
    CHILD: 'CHILD',
    ADULT: 'ADULT',
    INFANT: 'INFANT'
}

const childTicketType = new TicketTypeRequest(TICKET_TYPES.CHILD, 10)
const adultTicketType = new TicketTypeRequest(TICKET_TYPES.ADULT, 10)
const infantTicketType = new TicketTypeRequest(TICKET_TYPES.INFANT, 5)


ticketService.purchaseTickets(1, childTicketType, adultTicketType, infantTicketType)