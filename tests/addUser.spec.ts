import { test, expect } from '@playwright/test';
import { criarUsuarioAleatorio } from '../utis';

test.describe('App de Lista de Contatos - Página de Adicionar Usuário', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://thinking-tester-contact-list.herokuapp.com/addUser');
  });

  test('deve exibir o título e conteúdo corretos da página', async ({ page }) => {
    await expect(page).toHaveTitle(/Add User/);
    await expect(page.getByRole('heading', { name: 'Add User' })).toBeVisible();
    await expect(page.getByText('Sign up to begin adding your contacts!')).toBeVisible();
  });

  test('deve ter todos os campos obrigatórios do formulário', async ({ page }) => {
    await expect(page.getByPlaceholder('First Name')).toBeVisible();
    await expect(page.getByPlaceholder('Last Name')).toBeVisible();
    await expect(page.getByPlaceholder('Email')).toBeVisible();
    await expect(page.getByPlaceholder('Password')).toBeVisible();
  });

  test('deve ter botões de enviar e cancelar', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cancel' })).toBeVisible();
  });

  test.only('deve preencher e enviar formulário de registro de usuário', async ({ page }) => {
    const userData = await criarUsuarioAleatorio(page);
    
    // Verificar se chegou na página de lista de contatos
    await expect(page).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/contactList');
    
    // Verificar se o botão "Add a New Contact" está presente
    await expect(page.locator('#add-contact')).toBeVisible();
    await expect(page.locator('#add-contact')).toHaveText('Add a New Contact');
    
    // Verificar se o usuário foi criado com sucesso
    expect(userData).toBeDefined();
    expect(userData.firstName).toBeTruthy();
    expect(userData.lastName).toBeTruthy();
    expect(userData.email).toBeTruthy();
    expect(userData.password).toBeTruthy();
  });

  test('deve validar campos obrigatórios no formulário de adicionar usuário', async ({ page }) => {
    await page.getByRole('button', { name: 'Submit' }).click();
    // Formulário não deve ser enviado sem campos obrigatórios
    await expect(page).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/addUser');
  });

  test('deve lidar com formulário com dados parciais', async ({ page }) => {
    await page.getByPlaceholder('First Name').fill('Jane');
    await page.getByPlaceholder('Email').fill('jane@example.com');
    await page.getByRole('button', { name: 'Submit' }).click();
    
    // Deve permanecer na página do formulário ou mostrar erros de validação
    await expect(page).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/addUser');
  });
});

