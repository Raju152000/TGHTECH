import {test,Page} from '@playwright/test';

export class Login{
    page:Page;

    constructor(page:Page){
    this.page=page;
    }
    async login(email: string, password: string) {
        await this.page.locator('[name="email"]').fill(email);
        await this.page.locator('[name="password"]').fill(password);
        await this.page.getByRole('button', { name: 'Login' }).click();
      }

    async launchsite(){
        await this.page.goto('https://architect-testing.projectsmate.com/login');
        await this.page.getByRole('img', { name: 'Projectsmate Logo' }).isVisible();
    }
    async validLogin() {
        await this.login('abc@gmail.com', '12345');
      }
      async invalidLogin() {
        await this.login('abc@gmail.com', 'wrongpass');
      }
      async emptyLogin() {
        await this.login('', '');
      }
    
}

