# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: loginpage.spec.ts >> negative login with username: nltech@gamil.com and password : abcd
- Location: tests\loginpage.spec.ts:63:4

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: " Warning: No match for E-Mail Address and/or Password."
Received: " Warning: Your account has exceeded allowed number of login attempts. Please try again in 1 hour."
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - navigation [ref=e2]:
    - generic [ref=e4]:
      - list [ref=e6]:
        - listitem [ref=e7]:
          - link "$ Currency " [ref=e10] [cursor=pointer]:
            - /url: "#"
            - strong [ref=e11]: $
            - text: Currency
            - generic [ref=e12]: 
        - listitem
      - list [ref=e14]:
        - listitem [ref=e15]:
          - link " +91 98765 43210" [ref=e16] [cursor=pointer]:
            - /url: https://opencart.nltechtrainings.com/en-gb?route=information/contact
            - generic [ref=e17]: 
            - text: +91 98765 43210
        - listitem [ref=e18]:
          - link " My Account " [ref=e20] [cursor=pointer]:
            - /url: "#"
            - generic [ref=e21]: 
            - text: My Account
            - generic [ref=e22]: 
        - listitem [ref=e23]:
          - link " Wish List (0)" [ref=e24] [cursor=pointer]:
            - /url: https://opencart.nltechtrainings.com/en-gb?route=account/wishlist
            - generic [ref=e25]: 
            - text: Wish List (0)
        - listitem [ref=e26]:
          - link " Shopping Cart" [ref=e27] [cursor=pointer]:
            - /url: https://opencart.nltechtrainings.com/en-gb?route=checkout/cart
            - generic [ref=e28]: 
            - text: Shopping Cart
        - listitem [ref=e29]:
          - link " Checkout" [ref=e30] [cursor=pointer]:
            - /url: https://opencart.nltechtrainings.com/en-gb?route=checkout/checkout
            - generic [ref=e31]: 
            - text: Checkout
  - banner [ref=e32]:
    - generic [ref=e34]:
      - link [ref=e37] [cursor=pointer]:
        - /url: https://opencart.nltechtrainings.com/en-gb?route=common/home
        - img "NLTECH Trainings Hub" [ref=e38]
      - generic [ref=e40]:
        - textbox "Search" [ref=e41]
        - button "" [ref=e42] [cursor=pointer]
      - button " 0 item(s) - $0.00" [ref=e46] [cursor=pointer]:
        - generic [ref=e47]: 
        - text: 0 item(s) - $0.00
  - main [ref=e48]:
    - navigation [ref=e50]:
      - text: 
      - list [ref=e52]:
        - listitem [ref=e53]:
          - link "Desktops" [ref=e54] [cursor=pointer]:
            - /url: https://opencart.nltechtrainings.com/en-gb/catalog/desktops
        - listitem [ref=e55]:
          - link "Laptops & Notebooks" [ref=e56] [cursor=pointer]:
            - /url: https://opencart.nltechtrainings.com/en-gb/catalog/laptop-notebook
        - listitem [ref=e57]:
          - link "Components" [ref=e58] [cursor=pointer]:
            - /url: https://opencart.nltechtrainings.com/en-gb/catalog/component
        - listitem [ref=e59]:
          - link "Tablets" [ref=e60] [cursor=pointer]:
            - /url: https://opencart.nltechtrainings.com/en-gb/catalog/tablet
        - listitem [ref=e61]:
          - link "Software" [ref=e62] [cursor=pointer]:
            - /url: https://opencart.nltechtrainings.com/en-gb/catalog/software
        - listitem [ref=e63]:
          - link "Phones & PDAs" [ref=e64] [cursor=pointer]:
            - /url: https://opencart.nltechtrainings.com/en-gb/catalog/smartphone
        - listitem [ref=e65]:
          - link "Cameras" [ref=e66] [cursor=pointer]:
            - /url: https://opencart.nltechtrainings.com/en-gb/catalog/cameras
        - listitem [ref=e67]:
          - link "MP3 Players" [ref=e68] [cursor=pointer]:
            - /url: https://opencart.nltechtrainings.com/en-gb/catalog/mp3-players
    - generic [ref=e69]:
      - list [ref=e70]:
        - listitem [ref=e71]:
          - link "" [ref=e72] [cursor=pointer]:
            - /url: https://opencart.nltechtrainings.com/en-gb?route=common/home
        - listitem [ref=e74]:
          - link "Account" [ref=e75] [cursor=pointer]:
            - /url: https://opencart.nltechtrainings.com/en-gb?route=account/account
        - listitem [ref=e76]:
          - link "Login" [ref=e77] [cursor=pointer]:
            - /url: https://opencart.nltechtrainings.com/en-gb?route=account/login
      - generic [ref=e78]:
        - generic [ref=e79]: 
        - text: "Warning: Your account has exceeded allowed number of login attempts. Please try again in 1 hour."
        - button [ref=e80] [cursor=pointer]
      - generic [ref=e81]:
        - generic [ref=e83]:
          - generic [ref=e85]:
            - heading "New Customer" [level=2] [ref=e86]
            - paragraph [ref=e87]:
              - strong [ref=e88]: Register Account
            - paragraph [ref=e89]: By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made.
            - link "Continue" [ref=e91] [cursor=pointer]:
              - /url: https://opencart.nltechtrainings.com/en-gb?route=account/register
          - generic [ref=e94]:
            - heading "Returning Customer" [level=2] [ref=e95]
            - paragraph [ref=e96]:
              - strong [ref=e97]: I am a returning customer
            - generic [ref=e98]:
              - generic [ref=e99]: E-Mail Address
              - textbox "E-Mail Address" [ref=e100]: nltech@gamil.com
            - generic [ref=e101]:
              - generic [ref=e102]: Password
              - textbox "Password" [ref=e103]: abcd
              - link "Forgotten Password" [ref=e104] [cursor=pointer]:
                - /url: https://opencart.nltechtrainings.com/en-gb?route=account/forgotten
            - button "Login" [ref=e106] [cursor=pointer]
        - complementary [ref=e107]:
          - generic [ref=e108]:
            - link "Login" [ref=e109] [cursor=pointer]:
              - /url: https://opencart.nltechtrainings.com/en-gb?route=account/login
            - link "Register" [ref=e110] [cursor=pointer]:
              - /url: https://opencart.nltechtrainings.com/en-gb?route=account/register
            - link "Forgotten Password" [ref=e111] [cursor=pointer]:
              - /url: https://opencart.nltechtrainings.com/en-gb?route=account/forgotten
            - link "My Account" [ref=e112] [cursor=pointer]:
              - /url: https://opencart.nltechtrainings.com/en-gb?route=account/account
            - link "Payment Methods" [ref=e113] [cursor=pointer]:
              - /url: https://opencart.nltechtrainings.com/en-gb?route=account/payment_method
            - link "Address Book" [ref=e114] [cursor=pointer]:
              - /url: https://opencart.nltechtrainings.com/en-gb?route=account/address
            - link "Wish List" [ref=e115] [cursor=pointer]:
              - /url: https://opencart.nltechtrainings.com/en-gb?route=account/wishlist
            - link "Order History" [ref=e116] [cursor=pointer]:
              - /url: https://opencart.nltechtrainings.com/en-gb?route=account/order
            - link "Downloads" [ref=e117] [cursor=pointer]:
              - /url: https://opencart.nltechtrainings.com/en-gb?route=account/download
            - link "Subscriptions" [ref=e118] [cursor=pointer]:
              - /url: https://opencart.nltechtrainings.com/en-gb?route=account/subscription
            - link "Reward Points" [ref=e119] [cursor=pointer]:
              - /url: https://opencart.nltechtrainings.com/en-gb?route=account/reward
            - link "Returns" [ref=e120] [cursor=pointer]:
              - /url: https://opencart.nltechtrainings.com/en-gb?route=account/returns
            - link "Transactions" [ref=e121] [cursor=pointer]:
              - /url: https://opencart.nltechtrainings.com/en-gb?route=account/transaction
            - link "Newsletter" [ref=e122] [cursor=pointer]:
              - /url: https://opencart.nltechtrainings.com/en-gb?route=account/newsletter
  - contentinfo [ref=e123]:
    - generic [ref=e124]:
      - generic [ref=e125]:
        - generic [ref=e126]:
          - heading "Information" [level=5] [ref=e127]
          - list [ref=e128]:
            - listitem [ref=e129]:
              - link "Terms & Conditions" [ref=e130] [cursor=pointer]:
                - /url: https://opencart.nltechtrainings.com/en-gb/information/terms
            - listitem [ref=e131]:
              - link "Delivery Information" [ref=e132] [cursor=pointer]:
                - /url: https://opencart.nltechtrainings.com/en-gb/information/delivery
            - listitem [ref=e133]:
              - link "About Us" [ref=e134] [cursor=pointer]:
                - /url: https://opencart.nltechtrainings.com/en-gb/information/about-us
            - listitem [ref=e135]:
              - link "Privacy Policy" [ref=e136] [cursor=pointer]:
                - /url: https://opencart.nltechtrainings.com/en-gb/information/privacy
        - generic [ref=e137]:
          - heading "Customer Service" [level=5] [ref=e138]
          - list [ref=e139]:
            - listitem [ref=e140]:
              - link "Contact Us" [ref=e141] [cursor=pointer]:
                - /url: https://opencart.nltechtrainings.com/en-gb?route=information/contact
            - listitem [ref=e142]:
              - link "Returns" [ref=e143] [cursor=pointer]:
                - /url: https://opencart.nltechtrainings.com/en-gb?route=account/returns.add
            - listitem [ref=e144]:
              - link "Site Map" [ref=e145] [cursor=pointer]:
                - /url: https://opencart.nltechtrainings.com/en-gb?route=information/sitemap
        - generic [ref=e146]:
          - heading "Extras" [level=5] [ref=e147]
          - list [ref=e148]:
            - listitem [ref=e149]:
              - link "Brands" [ref=e150] [cursor=pointer]:
                - /url: https://opencart.nltechtrainings.com/en-gb/brands
            - listitem [ref=e151]:
              - link "Affiliate" [ref=e152] [cursor=pointer]:
                - /url: https://opencart.nltechtrainings.com/en-gb?route=account/affiliate
            - listitem [ref=e153]:
              - link "Specials" [ref=e154] [cursor=pointer]:
                - /url: https://opencart.nltechtrainings.com/en-gb?route=product/special
        - generic [ref=e155]:
          - heading "My Account" [level=5] [ref=e156]
          - list [ref=e157]:
            - listitem [ref=e158]:
              - link "My Account" [ref=e159] [cursor=pointer]:
                - /url: https://opencart.nltechtrainings.com/en-gb?route=account/account
            - listitem [ref=e160]:
              - link "Order History" [ref=e161] [cursor=pointer]:
                - /url: https://opencart.nltechtrainings.com/en-gb?route=account/order
            - listitem [ref=e162]:
              - link "Wish List" [ref=e163] [cursor=pointer]:
                - /url: https://opencart.nltechtrainings.com/en-gb?route=account/wishlist
            - listitem [ref=e164]:
              - link "Newsletter" [ref=e165] [cursor=pointer]:
                - /url: https://opencart.nltechtrainings.com/en-gb?route=account/newsletter
      - separator [ref=e166]
      - paragraph [ref=e167]:
        - text: Powered By
        - link "OpenCart" [ref=e168] [cursor=pointer]:
          - /url: https://www.opencart.com
        - text: NLTECH Trainings Hub © 2026
```

# Test source

```ts
  1   | // import {test,expect} from '@playwright/test';
  2   | // import {Loginpage} from '../src/pages/Loginpage.js';
  3   | // import { Homepage } from 'src/pages/Homepage.js';
  4   | 
  5   | 
  6   | // let lp:Loginpage;
  7   | // let hp:Homepage;
  8   | // test.beforeEach(async({page})=>
  9   | // {
  10  | //    lp = new Loginpage(page);
  11  | //    await lp.goToLoginPage();
  12  | //    hp = new Homepage(page);
  13  | 
  14  | // })
  15  | 
  16  | // test('user doing actual login test', async({})=>
  17  | // {
  18  | //    await lp.doLogin("psakg96@gmail.com","Ashok@123" );
  19  | //    let flag:boolean= await hp.isLogoutlinkavailable();
  20  | //    expect(flag).toBeTruthy();
  21  | // })
  22  | 
  23  | // importing from custom fixtures
  24  | import {test,expect} from '../src/fixtures/pageFixtures.js';
  25  | import {CsvHelper} from '../src/utils/csvUtils.js'
  26  | import {ExcelHelper} from '../src/utils/excelUtils.js'
  27  | import {JsonHelper} from '../src/utils/jsonUtils.js'
  28  | 
  29  | test.beforeEach(async({loginpage})=>
  30  | {
  31  |    await loginpage.goToLoginPage();
  32  | 
  33  | })
  34  | 
  35  | test('Login page test',async ({loginpage})=>
  36  | {
  37  |    
  38  |    let title=await loginpage.getLoginPageTitle();
  39  |    expect(title).toBe("Account Login");
  40  | })
  41  | 
  42  | test('Fprgot pwd link exist', async({loginpage})=>
  43  | {
  44  |    let isforgotpwdlinkavailable= loginpage.isForgotPWDLinkavailable();
  45  |    expect(isforgotpwdlinkavailable).toBeTruthy();
  46  | 
  47  | })
  48  | 
  49  | test('user doing actual login test', async({loginpage,homepage})=>
  50  | {
  51  |    //await loginpage.doLogin("psakg96@gmail.com","Ashok@123");
  52  |    await loginpage.doLogin(process.env.USER_NAME!, process.env.PASSWORD!); // ! -> used saying usename an dpassword will not be blank
  53  |    let flag:boolean= await homepage.isLogoutlinkavailable();
  54  |    expect(flag).toBeTruthy();
  55  | })
  56  | 
  57  | //* Negative tetsing
  58  | 
  59  | let testData = CsvHelper.readCsv("src/testData/loginData.csv");
  60  | 
  61  | for (let data of testData)
  62  | {
  63  |    test(`negative login with username: ${data.username} and password : ${data.password}`, async({loginpage})=>
  64  |    {
  65  |       await loginpage.doLogin(data.username,data.password);
  66  |       let errormsg= await loginpage.getpageerrormage();
> 67  |       expect(errormsg).toBe(" Warning: No match for E-Mail Address and/or Password.");
      |                        ^ Error: expect(received).toBe(expected) // Object.is equality
  68  | 
  69  |    })
  70  | }
  71  | 
  72  | //Negative test with excel
  73  | 
  74  | let testData2 = ExcelHelper.readExcel("src/testData/loginData.xlsx");
  75  | 
  76  | for (let data of testData2)
  77  | {
  78  |    test(`negative login from EXCEL with username: ${data.username} and password : ${data.password}`, async({loginpage})=>
  79  |    {
  80  |       await loginpage.doLogin(data.username,data.password);
  81  |       let errormsg= await loginpage.getpageerrormage();
  82  |       expect(errormsg).toBe(" Warning: No match for E-Mail Address and/or Password.");
  83  | 
  84  |    })
  85  | }
  86  | 
  87  | //Negative test with json
  88  | 
  89  | let testData3 = JsonHelper.readJson("src/testData/jsonData.json");
  90  | 
  91  | for (let data of testData3)
  92  | {
  93  |    test(`negative login from JSON with username: ${data.username} and password : ${data.password}`, async({loginpage})=>
  94  |    {
  95  |       await loginpage.doLogin(data.username,data.password);
  96  |       let errormsg= await loginpage.getpageerrormage();
  97  |       expect(errormsg).toBe(" Warning: No match for E-Mail Address and/or Password.");
  98  | 
  99  |    })
  100 | }
```