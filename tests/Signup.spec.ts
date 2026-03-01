import {test} from '@playwright/test'
import { signup } from '../Pages/signup'


test('launch the site',async({page})=>{
    const signup001= new signup(page);

    await signup001.launchsite();
   await signup001.validsignup(); 
   await signup001.invalidsignup();
   await signup001.empty();

});