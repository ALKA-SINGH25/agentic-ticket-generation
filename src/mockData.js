// Mock data for testing the application
export const mockTickets = [
  {
    ticketId: "T001",
    message: "Customer needs assistance with loan application process. They are having trouble uploading required documents.",
    workflow: "Loan Workflow",
    status: "Open"
  },
  {
    ticketId: "T002",
    message: "Technical issue with the payment gateway. Users are unable to complete transactions.",
    workflow: "Other Workflow",
    status: "In Progress"
  },
  {
    ticketId: "T003",
    message: "Request for loan modification due to change in financial circumstances.",
    workflow: "Loan Workflow",
    status: "Open"
  },
  {
    ticketId: "T004",
    message: "Bug report: Dashboard not displaying correct account balance information.",
    workflow: "Other Workflow",
    status: "Closed"
  },
  {
    ticketId: "T005",
    message: "Customer inquiry about interest rates and payment terms for personal loans.",
    workflow: "Loan Workflow",
    status: "In Progress"
  },
  {
    ticketId: "T006",
    message: "System performance issue: Slow response times during peak hours.",
    workflow: "Other Workflow",
    status: "Open"
  }
];

// Mock API functions for development/testing
export const mockApi = {
  getTickets: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockTickets);
      }, 500); // Simulate network delay
    });
  },

  getTicketById: (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const ticket = mockTickets.find(t => t.ticketId === id);
        if (ticket) {
          resolve(ticket);
        } else {
          reject(new Error('Ticket not found'));
        }
      }, 300);
    });
  },

  updateTicket: (id, data) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const ticketIndex = mockTickets.findIndex(t => t.ticketId === id);
        if (ticketIndex !== -1) {
          mockTickets[ticketIndex] = { ...mockTickets[ticketIndex], ...data };
          resolve(mockTickets[ticketIndex]);
        } else {
          reject(new Error('Ticket not found'));
        }
      }, 400);
    });
  }
};
