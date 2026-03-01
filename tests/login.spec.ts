import {test} from '@playwright/test';
import { Login } from '../Pages/login';


test('launch the site',async({page})=>{
    const login01 = new Login(page);
   await login01.launchsite();

await login01.validLogin();


await login01.invalidLogin();


await login01.emptyLogin();
});
