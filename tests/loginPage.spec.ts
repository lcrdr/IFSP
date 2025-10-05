import { test, expect } from '@playwright/test';

test.describe('App de Lista de Contatos - Página de Login ', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://thinking-tester-contact-list.herokuapp.com/');
  });

  test('deve exibir o título e conteúdo corretos da página', async ({ page }) => {
    await expect(page).toHaveTitle(/Contact List App/);
    await expect(page.getByRole('heading', { name: 'Contact List App' })).toBeVisible();
  });

  test('deve exibir mensagem de boas-vindas e link da documentação da API', async ({ page }) => {
    await expect(page.getByText('Welcome! This application is for testing purposes only.')).toBeVisible();
    await expect(page.getByText('The database will be purged as needed to keep costs down.')).toBeVisible();
    await expect(page.getByText('The API documentation can be found here.')).toBeVisible();
  });

  test('deve ter formulário de login com campos de email e senha', async ({ page }) => {
    await expect(page.getByText('Log In:')).toBeVisible();
    await expect(page.getByPlaceholder('Email')).toBeVisible();
    await expect(page.getByPlaceholder('Password')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();
  });

  test('deve ter seção de cadastro', async ({ page }) => {
    await expect(page.getByText('Not yet a user? Click here to sign up!')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Sign up' })).toBeVisible();
  });

  test('deve navegar para página de adicionar usuário quando botão de cadastro for clicado', async ({ page }) => {
    await page.getByRole('button', { name: 'Sign up' }).click();
    await expect(page).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/addUser');
  });

  test('deve tentar fazer login com credenciais inválidas', async ({ page }) => {
    await page.getByPlaceholder('Email').fill('test@example.com');
    await page.getByPlaceholder('Password').fill('invalidpassword');
    await page.getByRole('button', { name: 'Submit' }).click();
        await expect(page.locator('#error')).toBeVisible();
    await expect(page.locator('#error')).toHaveText('Incorrect username or password');
  });

  test('deve validar campos obrigatórios', async ({ page }) => {
    await page.getByRole('button', { name: 'Submit' }).click();
    // Formulário não deve ser enviado sem campos obrigatórios
    await expect(page).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/');
  });
});
