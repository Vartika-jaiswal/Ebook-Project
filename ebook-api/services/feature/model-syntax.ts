import camelCase from "./case";

const modelSyntax = (feature: string) =>{
   const name=  camelCase(feature);
   console.log("modelNa,me",name);
  return [
    `import { model,Schema } from "mongoose";\n`,
     `const newSchema = new Schema ({`,
     `\t`,
     `},{timestamps: true})\n`,
     `const ${name}Model = model("${name}",newSchema);`,
     `export default ${name}Model`
    ]
}

export default modelSyntax