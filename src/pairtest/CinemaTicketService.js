
import InvalidPurchaseException from "./lib/InvalidPurchaseException.js";
import TicketTypeRequest from "./lib/TicketTypeRequest.js";
import TicketService from "./TicketService.js";
import TicketPaymentService from '../thirdparty/paymentgateway/TicketPaymentService.js'
import SeatReservationService from '../thirdparty/seatbooking/SeatReservationService.js'

const TICKET_RATES = {
    CHILD: 15,
    ADULT: 25,
    INFANT: 0,
}

/**
 * Service layer for purchasing cinema tickets.
 *
 * @class CinemaTicketService
 * @extends TicketService
 * @description Use this class to coordinate ticket purchases, including validation
 * and interaction with underlying ticketing systems
 */

export default class CinemaTicketService extends TicketService {

    purchaseTickets(accountId, ...ticketTypeRequests) {

        this.#validateAccountId(accountId)
        this.#validateTicketTypeRequests(ticketTypeRequests)

        const totalTicketsCount = this.#getTicketRequestedTicketsWithType(ticketTypeRequests)

        this.#applyBusinessRules(totalTicketsCount)

        let totalAmount = this.#calculateTotalAmount(totalTicketsCount)
        let totalReservedSeats = this.#calculateTotalSeats(totalTicketsCount)

        const paymentService = new TicketPaymentService()
        paymentService.makePayment(accountId, totalAmount)

        const seatReservationSystem = new SeatReservationService()
        seatReservationSystem.reserveSeat(accountId, totalReservedSeats)

        console.log(totalAmount, totalReservedSeats)

        return {
            accountId,
            totalAmount,
            totalReservedSeats
        };
    }

    #validateAccountId(accountId){
        if(!Number.isInteger(accountId) || accountId <= 0){
            throw new InvalidPurchaseException('AccountId must be positve integer')
        }
    }

    #validateTicketTypeRequests(ticketTypeRequests){
        if(!ticketTypeRequests || ticketTypeRequests.length == 0){
            throw new InvalidPurchaseException('At least one request must be selected')
        }

        ticketTypeRequests.forEach(ticketRequestType => {
            if (!(ticketRequestType instanceof TicketTypeRequest)){
                throw new InvalidPurchaseException('Requests must be TicketTypeRequest instances')
            }

            const noOfTickets = ticketRequestType.getNoOfTickets()

            if(!Number.isInteger(noOfTickets) || noOfTickets <= 0){
                throw new InvalidPurchaseException('Each Ticket quantity must be a positive integer ')
            }
        })
    }

    #getTicketRequestedTicketsWithType(ticketTypeRequests){
        const totalTickets = ticketTypeRequests.reduce((curr, request) => {
            const type = request.getTicketType()
             curr[type] += request.getNoOfTickets()
             return curr
        },  { ADULT: 0, CHILD: 0, INFANT: 0 })

        return totalTickets
    }

    #applyBusinessRules(counts){
        const totalTickets = counts.ADULT + counts.CHILD + counts.INFANT

        if(totalTickets == 0){
            throw new InvalidPurchaseException('At least one ticket must be request')
        }

        if(totalTickets > 25){
            throw new InvalidPurchaseException('Maximum tickets requested should not excceed 25')
        }

        if(counts.ADULT == 0 && (counts.CHILD > 0 ||  counts.INFANT > 0)){
            throw new InvalidPurchaseException('Child and Infant tickets required at least one Adult')
        }

        if(counts.INFANT > counts.ADULT) {
            throw new InvalidPurchaseException('Each infant should be accompanied by one Adult')
        }
    }

    #calculateTotalAmount(count){
        return (count.ADULT * TICKET_RATES.ADULT) + (count.CHILD * TICKET_RATES.CHILD) + (count.INFANT * TICKET_RATES.INFANT)
    }

    #calculateTotalSeats(count){
        return count.ADULT + count.CHILD
    }
}


