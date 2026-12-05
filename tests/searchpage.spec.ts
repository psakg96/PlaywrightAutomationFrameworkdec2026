import { Homepage } from 'src/pages/Homepage.js';
import {test,expect} from '../src/fixtures/pageFixtures.js';


test.beforeEach(async({loginpage})=>
{
   
   await loginpage.goToLoginPage();
   await loginpage.doLogin(process.env.USER_NAME!, process.env.PASSWORD!);
   
})

test('verify search functionalty',async({homepage,searchresultspage})=>
{
    await homepage.doSearch("macbook");
    let searchHeader=await searchresultspage.getsearchresultspageHeader();
    expect(searchHeader).toContain("Search - macbook");
    
})

test('verify search functionlity result count', async({homepage,searchresultspage})=>
{
    await homepage.doSearch("macbook");
    let searchcount = await searchresultspage.getsearchresultscount();
    expect(searchcount).toBeGreaterThan(0);

})

test('click product is landed to product page', async({homepage,searchresultspage,page})=>
{
    await homepage.doSearch("macbook");
     await searchresultspage.selectandclickroduct("MacBook Air");
     expect(page).toHaveTitle("MacBook Air");
    

})

