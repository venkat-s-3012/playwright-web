import { test, request, expect } from "@playwright/test"
export class APIUtils {

    loginPayLoad: any

    constructor(loginPayLoad:any){
        this.loginPayLoad = loginPayLoad
    }

    async createToken(){

        const apiContext = await request.newContext();
        const response = await apiContext.post('https://api.eventhub.rahulshettyacademy.com/api/auth/login',
            {
                data: this.loginPayLoad,
                headers:{
                    'Content-Type': 'application/json'
                }
            }
        )

        await expect(response.status()).toBe(200)
        const jsoBody = await response.json()
        const token = await jsoBody.token;

        return token
    }
}

