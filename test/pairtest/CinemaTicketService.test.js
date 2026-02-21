import { expect } from 'chai';

import { TICKET_TYPES } from '../../constants.js';

import CinemaTicketService from '../../src/pairtest/CinemaTicketService.js';
import TicketTypeRequest from '../../src/pairtest/lib/TicketTypeRequest.js';
import InvalidPurchaseException from '../../src/pairtest/lib/InvalidPurchaseException.js';


describe('CinemaTicketService', () => {
    let service;

    before(() => {
        service = new CinemaTicketService();
    });

    it('Should throw non integer accountId error', () => {
        expect(() => service.purchaseTickets('SomeRandomString', new TicketTypeRequest(TICKET_TYPES.ADULT, 1)))
            .to.throw(InvalidPurchaseException);
    });

    it('Should throw error accoundId must be greater than 0', () => {
        expect(() => service.purchaseTickets(0, new TicketTypeRequest(TICKET_TYPES.ADULT, 1)))
            .to.throw(InvalidPurchaseException);
    });

    it('Should throw error when no ticket purchase is requested', () => {
        expect(() => service.purchaseTickets(1))
            .to.throw(InvalidPurchaseException);
    });

    it('Should throw error when request type is not TicketTypeRequest', () => {
        expect(() => service.purchaseTickets(1, { type: TICKET_TYPES.ADULT , quantity: 1 }))
            .to.throw(InvalidPurchaseException);
    });

    it('Should throw error when ticket quantity is 0', () => {
        expect(() => service.purchaseTickets(1, new TicketTypeRequest(TICKET_TYPES.ADULT, 0)))
            .to.throw(InvalidPurchaseException);
    });

    it('Should throw error when child or infant ticket requested without adult', () => {
        expect(() => service.purchaseTickets(1, new TicketTypeRequest(TICKET_TYPES.CHILD, 1)))
            .to.throw(InvalidPurchaseException);
        
          expect(() => service.purchaseTickets(1, new TicketTypeRequest(TICKET_TYPES.INFANT, 1)))
            .to.throw(InvalidPurchaseException);
    });

    it('Should throw error when infant tickets exceed adult tickets', () => {
        expect(() => service.purchaseTickets(
            1,
            new TicketTypeRequest(TICKET_TYPES.ADULT, 1),
            new TicketTypeRequest(TICKET_TYPES.INFANT, 2)
        )).to.throw(InvalidPurchaseException);
    });

    it('Should throw error when total tickets exceed 25', () => {
        expect(() => service.purchaseTickets(
            1,
            new TicketTypeRequest(TICKET_TYPES.ADULT, 25),
            new TicketTypeRequest(TICKET_TYPES.CHILD, 1)
        )).to.throw(InvalidPurchaseException);
    });

    it('Should calculate valid purchase amount and reserved seeat', () => {
       const request1 =  service.purchaseTickets(
            1,
            new TicketTypeRequest(TICKET_TYPES.ADULT, 1),
            new TicketTypeRequest(TICKET_TYPES.CHILD, 1),
            new TicketTypeRequest(TICKET_TYPES.INFANT, 1)
        );

        expect(request1.accountId).to.equal(1)
        expect(request1.totalAmount).to.equal(40)
        expect(request1.totalReservedSeats).to.equal(2)


        const request2 =  service.purchaseTickets(
            100,
            new TicketTypeRequest(TICKET_TYPES.ADULT, 10),
            new TicketTypeRequest(TICKET_TYPES.CHILD, 10),
            new TicketTypeRequest(TICKET_TYPES.INFANT, 5)
        );

        expect(request2.accountId).to.equal(100)
        expect(request2.totalAmount).to.equal(400)
        expect(request2.totalReservedSeats).to.equal(20)
    });
});


