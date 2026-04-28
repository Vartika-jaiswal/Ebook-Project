import express from "express"
const StorageRouter = express.Router()
import { fetchStorage, createFile, downloadFile, deleteFile,uploadPic } from  './storage.controller'
import multer from 'multer'
import multerS3 from 'multer-s3'
import s3 from '../util/s3.util'
import {v4 as uniqueId} from 'uuid';
console.log(uniqueId());

const upload = multer({
   storage: multerS3({
      s3,
      bucket: process.env.BUCKET as string,
      key:(req,file,cb)=>{
         const {fieldname} = file
         const base = (fieldname === "file" ? process.env.BUCKET_FOLDER : process.env.PIC_FOLDER)
        const arr = file.originalname.split(".");
        const ext = arr[arr.length-1];
         cb(null,`${base}/${uniqueId()}.${ext}`)
      },
      acl:(req,file,cb)=>{
         const {fieldname} = file
         cb(null, fieldname === "file" ? 'private' : 'public-read')
      },    // used to make the uploading pic as public
   })
})

StorageRouter.get('/',fetchStorage)
StorageRouter.post('/',upload.single('file'), createFile)
StorageRouter.post('/upload-pic',upload.single('pic'), uploadPic)
StorageRouter.post('/download',downloadFile)
StorageRouter.post('/delete',deleteFile)




export default StorageRouter