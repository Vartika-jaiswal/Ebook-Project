import { existsSync, mkdirSync, writeFileSync } from "fs";
import logger from "node-color-log"
import path from "path";
import modelSyntax from "./model-syntax";
import camelCase from "./case";
import controllerSyntax from "./controller-syntax";
import routerSyntax from "./router-syntax";
import { endpointSetup } from "./endpoint";

const argsArray = process.argv.slice(2);
const args = argsArray.map((item)=> item.toLowerCase());
const feature = args.join("-");
console.log(feature);

const root = process.cwd();
const folder = path.join(root,"src",feature)
console.log(folder);

const featureService = () =>{
    try{
       if(existsSync(folder))
          return logger.error("Service already exist !");

       mkdirSync(folder)  
    //    model
       writeFileSync(path.join(folder,`${feature}.model.ts`), modelSyntax(feature).join("\n").toString())
    //    controller
       writeFileSync(path.join(folder,`${feature}.controller.ts`),controllerSyntax(feature).join("\n").toString())
    //    routes
       writeFileSync(path.join(folder,`${feature}.routes.ts`),routerSyntax(feature).join("\n").toString())
    //    interface
       writeFileSync(path.join(folder,`${feature}.interface.ts`),"//Controller")

    // endpoint 

    endpointSetup(feature)

      logger.success(`${feature} Service Created!`)    
    }
    catch(err:any){
       logger.error(err.message)
    }

}

featureService();
