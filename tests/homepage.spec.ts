// import {test,expect} from '@playwright/test'
// import { Loginpage } from 'src/pages/Loginpage.js'
// import {Homepage} from 'src/pages/Homepage.js'

// let lp:Loginpage;
// let hp:Homepage;

// test.beforeEach(async({page})=>
// {
//    lp = new Loginpage(page);
//    await lp.goToLoginPage();
//    await lp.doLogin("psakg96@gmail.com","Ashok@123");
//    hp = new Homepage(page);
// })

// test('Homepage title test',async()=>
// {
//     let homePageTitle = await hp.getHomepageTitle();
//     expect(homePageTitle).toBe("My Account");
// })

//*** fixtures */

import {test,expect} from '../src/fixtures/pageFixtures.js'
import { Loginpage } from 'src/pages/Loginpage.js'
import {Homepage} from 'src/pages/Homepage.js'

test.beforeEach(async({loginpage})=>
{
   
   await loginpage.goToLoginPage();
   await loginpage.doLogin(process.env.USER_NAME!, process.env.PASSWORD!);
   
})


test('Homepage title test',async({homepage})=>
{
    let homePageTitle = await homepage.getHomepageTitle();
    expect(homePageTitle).toBe("My Account");
})

test('Homepage logot link test ', async({homepage})=>
{
    let logotlinkavlble = await homepage.isLogoutlinkavailable();
    expect(logotlinkavlble).toBeTruthy();

})

test('Homeage headers test @sanity', async({homepage})=>
{
    let headerscount =await homepage.getHomepageheaders();
    expect.soft(headerscount).toHaveLength(3);

})
