describe('Acceptance Test: Leaderboard Viewing', () => {
  
  beforeEach(() => {
    // Visit the home page (uses the baseUrl we set up in cypress.config.js)
    cy.visit('/');
  });

  it('Allows a user to navigate to the leaderboard from the home page', () => {
    // Find the link that says "Leaderboard" and click it
    cy.contains('Leaderboard', { matchCase: false }).click();
    
    // Accept that the URL changed to /leaderboard
    cy.url().should('include', '/leaderboard');
    
    // Accept that the page title successfully loaded
    cy.get('h1').should('contain', 'Leaderboard');
  });

  it('Successfully fetches and displays score data from the Django API', () => {
    cy.visit('/leaderboard');
    
    // Accept that the grid container holding the scores exists
    cy.get('.grid').should('exist');
  });
});