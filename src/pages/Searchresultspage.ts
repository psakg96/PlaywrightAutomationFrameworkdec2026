import {Page, Locator} from '@playwright/test';
import { Basepage } from './Basepage.js';

export class Searchresultspage extends Basepage
{
    private readonly resultHeader:Locator;    // for search results page header name
    private readonly searchResults:Locator;

    constructor(page:Page)
    {
        super(page);
        this.resultHeader=page.locator("h1");
        this.searchResults=page.locator("div.product-thumb");
    }

    async getsearchresultspageHeader():Promise<string>
    {
       return await this.resultHeader.innerText();
    }

    async getsearchresultscount():Promise<number>
    {
       return await this.searchResults.count();
    }

    async selectandclickroduct(productName:string):Promise<void>
    {
      let productLocator:Locator = this.page.getByRole('link',{name:productName, exact:true}).first();
      console.log(`clicking on product :${productName}`);
      await productLocator.click();
    }
}

