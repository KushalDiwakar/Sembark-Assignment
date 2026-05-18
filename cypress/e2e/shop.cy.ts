describe('Sembark Shop', () => {
  it('loads products, opens a detail page, and adds an item to the cart', () => {
    cy.visit('/');
    cy.contains('Products');
    cy.contains('View details', { timeout: 15000 }).first().click();
    cy.url().should('include', '/product/');
    cy.contains('Add to Cart', { timeout: 15000 }).click();
    cy.get('[data-testid="cart-footer"]').should('contain', 'Total items: 1');
    cy.contains('Cart (1)').click();
    cy.contains('My Cart');
  });

  it('keeps filters in the URL for refresh, detail-page navigation, and home navigation', () => {
    cy.visit('/?category=1&category=2&sort=price-asc');
    cy.get('#sort').should('have.value', 'price-asc');
    cy.get('input[type="checkbox"]').eq(0).should('be.checked');
    cy.reload();
    cy.get('#sort').should('have.value', 'price-asc');
    cy.url().should('include', 'category=1');
    cy.url().should('include', 'category=2');
    cy.contains('View details', { timeout: 15000 }).first().click();
    cy.url().should('include', 'category=1');
    cy.url().should('include', 'sort=price-asc');
    cy.contains('Back to Home').click();
    cy.url().should('include', 'category=1');
    cy.get('#sort').should('have.value', 'price-asc');
  });

  it('restores saved filters when returning to home from a clean home URL', () => {
    cy.visit('/?category=1&sort=title-asc');
    cy.visit('/cart');
    cy.contains('Home').click();
    cy.url().should('include', 'category=1');
    cy.url().should('include', 'sort=title-asc');
  });
});
