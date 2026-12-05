import {test as baseTest} from '@playwright/test'
import {Loginpage} from '../pages/Loginpage.js'
import {Homepage} from '../pages/Homepage.js'
import {Searchresultspage} from '../pages/Searchresultspage.js'
import {Productinfopage} from '../pages/Productinfopage.js'
 
// define the types of page fixtures

type pageFixtures = {
    loginpage:Loginpage
    homepage:Homepage
    searchresultspage:Searchresultspage
    productinfopage:Productinfopage

}

export let test = baseTest.extend<pageFixtures>({

    loginpage:async({page},use)=>
    {
        let loginpage=new Loginpage(page);
        await use(loginpage)
    },

    homepage:async({page},use)=>
    {
        let homepage=new Homepage(page);
        await use(homepage)
    },

    searchresultspage:async({page},use)=>
    {
        let searchresultspage=new Searchresultspage(page);
        await use(searchresultspage)
    },

     productinfopage:async({page},use)=>
    {
        let productinfopage=new Productinfopage(page);
        await use(productinfopage)
    },

})

export {expect} from '@playwright/test'
