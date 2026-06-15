describe('Ujian Sistem Profil Pelajar', () => {

    it('Memastikan borang maklumat pelajar berfungsi dengan betul', () => {

        cy.visit('index.html');

        cy.get('#nama')
          .type('Ald Zukhruf');

        cy.get('#program')
          .select('Perisian');

        cy.get('#email')
          .type('zukhruf@gmail.com');

        cy.contains('Papar Maklumat')
          .click();

        cy.get('#output')
          .should('contain','Ald Zukhruf');

        cy.get('#output')
          .should('contain','Perisian');

        cy.get('#output')
          .should('contain','zukhruf@gmail.com');
    });

});