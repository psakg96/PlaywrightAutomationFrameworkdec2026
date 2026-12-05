import {test, expect} from '../../src/fixtures/apiFixtures.js';

const TOKEN = process.env.API_TOKEN;

let AUTH_TOKEN= {'Authorization' : `Bearer ${TOKEN}`};

test('Get all users gorest api', async({apiHelper})=>
{
    let response = await apiHelper.getRequest("/public/v2/users/",AUTH_TOKEN );
    
    console.log(response.responseBody);

    expect(response.statusCode).toBe(200)

})
