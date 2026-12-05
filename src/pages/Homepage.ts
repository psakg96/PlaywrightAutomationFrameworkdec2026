import {Page, Locator} from '@playwright/test';
import { Basepage } from './Basepage.js';

export class Homepage extends Basepage
{
    private readonly headers:Locator;
    private readonly logoutlink:Locator;
    

    constructor(page:Page)
    {
        super(page)
        this.headers=page.locator("h2");
        this.logoutlink=page.locator("(//a[text()='Logout'])[2]");
    }

    async getHomepageTitle():Promise<string>
    {
       return await this.page.title();
    }
    
    async getHomepageheaders():Promise<string[]>
    {
       let headerslist:string[]= await this.headers.allInnerTexts();
       return headerslist;
    }

    async isLogoutlinkavailable():Promise<boolean>
    {
      return await this.logoutlink.isVisible();
    }

    async doSearch(searchText:string)
    {
        console.log(`searching for product : ${searchText}`);
        await this.searchBar.fill(searchText);
        await this.searchIcon.click();
    }


}

