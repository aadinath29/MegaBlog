import conf from "../Conf/conf";
import { Client, Account, ID } from "appwrite";
class AuthService {
    client = new Client();
    account ;
    constructor(){
        this.client.setEndpoint(conf.appwriteurl)
            .setProject(conf.appwriteProjectId)
        this.account = new Account(this.client);
    }

    async createaccount({email, password, name}){
        try {
            const userAccount = await this.account.create(ID.unique(), email, password, name);
            return userAccount;
        } catch (error) {
            throw error;
        }
    }
    async login({email , password}){
        try {
            return await this.account.createEmailPasswordSession(email , password);
        }
        catch(error){
            throw error ;
        }
    }
    async getCurrentUser(){
        try {
          return   await this.account.get();
        }catch(error){
            console.log("Appwrite serive :: getCurrentUser",error) 
            
        }
        return null ;
    }
    async logout(){
        try {
            await this.account.deleteSessions();
        }catch(error){
            console.log("appwrite service :: logout", error);
        }
    }
}

export default AuthService 