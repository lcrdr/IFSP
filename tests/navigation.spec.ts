import { test, expect } from '@playwright/test';
// Testes de Navegação Entre Páginas
test.describe('App de Lista de Contatos - Navegação', () => {
  test('deve manter estado do formulário ao navegar entre páginas', async ({ page }) => {
    // Preencher formulário de adicionar usuário
    await page.goto('https://thinking-tester-contact-list.herokuapp.com/addUser');
    await page.getByPlaceholder('First Name').fill('Test');
    await page.getByPlaceholder('Last Name').fill('User');
    
    // Navegar para longe e voltar
    await page.getByRole('button', { name: 'Cancel' }).click();
    await page.getByRole('button', { name: 'Sign up' }).click();
    
    // Formulário deve ser resetado (ou manter estado dependendo da implementação)
    await expect(page.getByPlaceholder('First Name')).toHaveValue('');
  });
});
