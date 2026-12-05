import {test,expect} from '@playwright/test'


let AUTH_TOKEN = {'Authorization':'Bearer cec5b9d5f18030b14a3d81318b360ed2ee4573d227688ee4d48bdbb4c4d4b6e0'}

test('fetch all user data', async({request})=>
{
    let response =await request.get("https://gorest.co.in/public/v2/users",{headers:AUTH_TOKEN})
    //console.log(response)

    console.log("********")

    let respbody = await response.json()
    console.log(respbody)
    console.log('status code is:'+response.status())
})

test('create user', async({request})=>
{
    let userdata =
    {
        "name":"ashok",
        "email":`ashok${Date.now()}@gmail.com`,
        "gender":"male",
        "status":"active"
    }
    let response =await request.post("https://gorest.co.in/public/v2/users",
                                        {headers:AUTH_TOKEN,data:userdata})
                                        console.log("****************")
    let respbody = await response.json()
    console.log(respbody)
    console.log('status code is:'+response.status()) 

})