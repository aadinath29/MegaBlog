import conf from "../Conf/conf";
import { Client, Database, ID, Storage, Query } from "Appwrite";

class Service {
    client = new Client();
    databases;
    bucket ;
    constructor(){
        this.client.setEndpoint(conf.appwriteurl)
            .setProject(conf.appwriteProjectId)
        this.databases = new Database(this.client);
        this.bucket = new Storage(this.client);

    }

    async createPost({title , content , slug , featuredImage , status , userId}){
        try {return await this.databases.createDocument(
            conf.appwritedatabaseId,
            conf.appwritecollectionId,
            slug,
            {
                title,
                content , 
                featuredImage,
                status ,
                userId
            }
        )}
        catch(error){
            console.log("error occured : while create post" , error );
          
        }

    }
    async updatePost({title , content , slug , featuredImage , status , userId}){
        try {
            return await this.databases.updateDocument(
            conf.appwritedatabaseId,
            conf.appwritecollectionId,
            slug,
            {
                title,
                content , 
                featuredImage,
                status ,
                userId
            }
        )
            
        } catch (error) {
            console.log("the error::while update " , error);
        }
    }

    async deletePost(slug){
        try {
            return await this.databases.deleteDocument(
                conf.appwritedatabaseId,
                conf.appwritecollectionId,
                slug
            )
        } catch (error) {
            console.log("the error Occured :: while Deleting the post", error);
            return false;
        }
        
    }
    async getPost(slug){
        try {
            return await this.databases.getDocument(
            conf.appwritedatabaseId,
            conf.appwritecollectionId,
            slug
        )
            
        } catch (error) {
            console.log("Appwrite servise :: getPost" ,error);
        }
    }
    async getPosts(Queries = [Query.equal("status" , "active")]){
        try {
            return await this.databases.listDocument( conf.appwritedatabaseId,
            conf.appwritecollectionId,
            Queries , 
            100
            )
            
        } catch (error) {
            console.log("appwrite service :: getPosts" , error);
        }
    }

    async uploadFile(file){
        try {
            return await this.bucket.createFile(
                conf.appwritebucketId,
                ID.unique(),
                file
            )
        } catch (error) {
            console.log("appwrite service :: fileupload");
        }
    }

    async deleteFile(fileId){
        try {
            await this.bucket.deleteFile(
                conf.appwritebucketId,
                fileId
            )
            return true ;

        } catch (error) {
            console.log("appwrite service :: deleting file" , error);
            return false;
        }
    }

    getFilePrivew(fileId){
        try {
            return this.bucket.getFilePreview(
                conf.appwritebucketId,
                fileId
            )
        } catch (error) {
            
        }
    }
}
const service = new Service();

export default service ;