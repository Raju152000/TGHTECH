import {test,Page} from '@playwright/test';



export class signup{
    page:Page;
 constructor(page:Page){
    this.page=page;
 }
async signup01(name:string,email:string,organisationname: string,password:string,invitecode:string){
    await this.page.locator('[name="name"]').fill(name);
    await this.page.locator('[name="email"]').fill(email);
    await this.page.locator('[name="organisationName"]').fill(organisationname);
    await this.page.locator('[name="password"]').fill(password);
    await this.page.locator('[name="inviteCode"]').fill(invitecode);
}
async launchsite(){
    await this.page.goto('https://architect-testing.projectsmate.com/signup');    
}
async validsignup(){
    await this.signup01('ram','abc@gmail.com','abc pvt ltd','12345','ABCD');
}

async invalidsignup(){
    await this.signup01('123213','123123123','123123213','213123123','12312312');
}
async empty(){
    await this.signup01('','','','','');
}
 }
