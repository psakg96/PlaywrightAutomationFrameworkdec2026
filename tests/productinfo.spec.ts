import { Searchresultspage } from 'src/pages/Searchresultspage.js';
import {test,expect} from '../src/fixtures/pageFixtures.js';

test.beforeEach(async({loginpage})=>
{
   
   await loginpage.goToLoginPage();
   await loginpage.doLogin(process.env.USER_NAME!, process.env.PASSWORD!);
   
})

test('verify product images count', async({homepage,productinfopage,searchresultspage})=>
{
    await homepage.doSearch("Macbook");
    await searchresultspage.selectandclickroduct("MacBook Air");

    let imagecount=await productinfopage.getproducimagescount();
    expect(imagecount).toBeGreaterThan(0);
    
})

test('verify product complete info', async({homepage,productinfopage,searchresultspage})=>
{
    await homepage.doSearch("Macbook");
    await searchresultspage.selectandclickroduct("MacBook Air");

    let completeinfo=await productinfopage.getProductcompleteInfo();
    console.log(completeinfo);

    expect.soft(completeinfo.get("Brand")).toBe("Apple");
    expect.soft(completeinfo.get("Product Code")).toBe("Product 17");
    expect.soft(completeinfo.get("Reward Points")).toBe("700");
    expect.soft(completeinfo.get("Availability")).toBe("In Stock");
    expect.soft(completeinfo.get("Product price")).toBe("$1,202.00");
    
})

test("Check if Logo is available on Product Info Page", async({productinfopage})=>
{
    let isLogoVisible=await productinfopage.isLogoVisible();
    expect(isLogoVisible).toBeTruthy();

})

