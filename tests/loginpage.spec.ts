// import {test,expect} from '@playwright/test';
// import {Loginpage} from '../src/pages/Loginpage.js';
// import { Homepage } from 'src/pages/Homepage.js';


// let lp:Loginpage;
// let hp:Homepage;
// test.beforeEach(async({page})=>
// {
//    lp = new Loginpage(page);
//    await lp.goToLoginPage();
//    hp = new Homepage(page);

// })

// test('user doing actual login test', async({})=>
// {
//    await lp.doLogin("psakg96@gmail.com","Ashok@123" );
//    let flag:boolean= await hp.isLogoutlinkavailable();
//    expect(flag).toBeTruthy();
// })

// importing from custom fixtures
import {test,expect} from '../src/fixtures/pageFixtures.js';
import {CsvHelper} from '../src/utils/csvUtils.js'
import {ExcelHelper} from '../src/utils/excelUtils.js'
import {JsonHelper} from '../src/utils/jsonUtils.js'

test.beforeEach(async({loginpage})=>
{
   await loginpage.goToLoginPage();

})

test('Login page test',async ({loginpage})=>
{
   
   let title=await loginpage.getLoginPageTitle();
   expect(title).toBe("Account Login");
})

test('Fprgot pwd link exist', async({loginpage})=>
{
   let isforgotpwdlinkavailable= loginpage.isForgotPWDLinkavailable();
   expect(isforgotpwdlinkavailable).toBeTruthy();

})

test('user doing actual login test @sanity', async({loginpage,homepage})=>
{
   //await loginpage.doLogin("psakg96@gmail.com","Ashok@123");
   await loginpage.doLogin(process.env.USER_NAME!, process.env.PASSWORD!); // ! -> used saying usename an dpassword will not be blank
   let flag:boolean= await homepage.isLogoutlinkavailable();
   expect(flag).toBeTruthy();
})

//* Negative tetsing

let testData = CsvHelper.readCsv("src/testData/loginData.csv");

for (let data of testData)
{
   test(`negative login with username: ${data.username} and password : ${data.password}`, async({loginpage})=>
   {
      await loginpage.doLogin(data.username,data.password);
      let errormsg= await loginpage.getpageerrormage();
      expect(errormsg).toBe(" Warning: No match for E-Mail Address and/or Password.");

   })
}

//Negative test with excel

let testData2 = ExcelHelper.readExcel("src/testData/loginData.xlsx");

for (let data of testData2)
{
   test(`negative login from EXCEL with username: ${data.username} and password : ${data.password}`, async({loginpage})=>
   {
      await loginpage.doLogin(data.username,data.password);
      let errormsg= await loginpage.getpageerrormage();
      expect(errormsg).toBe(" Warning: No match for E-Mail Address and/or Password.");

   })
}

//Negative test with json

let testData3 = JsonHelper.readJson("src/testData/jsonData.json");

for (let data of testData3)
{
   test(`negative login from JSON with username: ${data.username} and password : ${data.password}`, async({loginpage})=>
   {
      await loginpage.doLogin(data.username,data.password);
      let errormsg= await loginpage.getpageerrormage();
      expect(errormsg).toBe(" Warning: No match for E-Mail Address and/or Password.");

   })
}