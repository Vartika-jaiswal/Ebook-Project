import express from "express"
const EbookRouter = express.Router()
import { createEbook, deleteEbook, fetchEbook, updateEbook } from  './ebook.controller'

EbookRouter.get('/',fetchEbook)
EbookRouter.post('/',createEbook)
EbookRouter.put('/:id',updateEbook)
EbookRouter.delete('/:id',deleteEbook)


export default EbookRouter