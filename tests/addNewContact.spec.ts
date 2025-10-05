import { test, expect } from '@playwright/test';
import { criarUsuarioAleatorio } from '../utis';

test.describe('App de Lista de Contatos - Adicionar Novo Contato', () => {
  let userData: any;

  test.beforeEach(async ({ page }) => {
    userData = await criarUsuarioAleatorio(page);
    
    // Verificar se chegou na página de lista de contatos
    await expect(page).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/contactList');
  });

  test('deve exibir a página de adicionar novo contato', async ({ page }) => {
    await page.locator('#add-contact').click();
    
    await expect(page).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/addContact');
    
    await expect(page.getByRole('heading', { name: 'Add Contact' })).toBeVisible();
  });

  test('deve ter todos os campos obrigatórios do formulário de contato', async ({ page }) => {
    await page.locator('#add-contact').click();
    
    await expect(page.getByPlaceholder('First Name')).toBeVisible();
    await expect(page.getByPlaceholder('Last Name')).toBeVisible();
    await expect(page.getByPlaceholder('yyyy-MM-dd')).toBeVisible();
    await expect(page.getByPlaceholder('Email')).toBeVisible();
    await expect(page.locator('#phone')).toBeVisible();
    await expect(page.locator('#street1')).toBeVisible();
    await expect(page.getByPlaceholder('City')).toBeVisible();
    await expect(page.getByPlaceholder('State or Province')).toBeVisible();
    await expect(page.getByPlaceholder('Postal Code')).toBeVisible();
    await expect(page.getByPlaceholder('Country')).toBeVisible();
  });

  test('deve ter botões de submit e cancel', async ({ page }) => {
    // Navegar para a página de adicionar contato
    await page.locator('#add-contact').click();
    
    // Verificar se os botões estão presentes
    await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cancel' })).toBeVisible();
  });

  test('deve preencher e enviar formulário de novo contato', async ({ page }) => {
    await page.locator('#add-contact').click();
    
    await page.getByPlaceholder('First Name').fill('João');
    await page.getByPlaceholder('Last Name').fill('Silva');
    await page.getByPlaceholder('yyyy-MM-dd').fill('1990-01-15');
    await page.getByPlaceholder('Email').fill('joao.silva@example.com');
    await page.locator('#phone').fill('11999999999');
    await page.locator('#street1').fill('Rua das Flores, 123');
    await page.getByPlaceholder('City').fill('São Paulo');
    await page.getByPlaceholder('State or Province').fill('SP');
    await page.getByPlaceholder('Postal Code').fill('01234-567');
    await page.getByPlaceholder('Country').fill('Brasil');
    
    // Submeter o formulário
    await page.getByRole('button', { name: 'Submit' }).click();
    
    // Verificar se voltou para a lista de contatos
    await expect(page).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/contactList');

    await expect(page.getByText('João Silva')).toBeVisible();
  });

  test('deve validar campos obrigatórios no formulário de contato', async ({ page }) => {
    // Navegar para a página de adicionar contato
    await page.locator('#add-contact').click();
    
    // Tentar submeter sem preencher campos
    await page.getByRole('button', { name: 'Submit' }).click();
    
    // Deve permanecer na página de adicionar contato
    await expect(page).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/addContact');
  });

  test('deve cancelar criação de contato e voltar para lista', async ({ page }) => {
    // Navegar para a página de adicionar contato
    await page.locator('#add-contact').click();
    
    // Clicar em Cancel
    await page.getByRole('button', { name: 'Cancel' }).click();
    
    // Deve voltar para a lista de contatos
    await expect(page).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/contactList');
  });

  test('deve lidar com formulário com dados parciais', async ({ page }) => {
    // Navegar para a página de adicionar contato
    await page.locator('#add-contact').click();
    
    // Preencher apenas alguns campos
    await page.getByPlaceholder('First Name').fill('Maria');
    await page.getByPlaceholder('Last Name').fill('Santos');
    await page.getByPlaceholder('Email').fill('maria@example.com');
    
    // Tentar submeter
    await page.getByRole('button', { name: 'Submit' }).click();
    
    // Deve permanecer na página de adicionar contato
    await expect(page).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/addContact');
  });
});
