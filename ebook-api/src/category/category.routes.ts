import express from "express"
const CategoryRouter = express.Router()
import { createCategory, deleteCategory, fetchCategory, fetchCategoryById, updateCategory } from  './category.controller'

CategoryRouter.get('/',fetchCategory)
CategoryRouter.get('/:id',fetchCategoryById)
CategoryRouter.post('/',createCategory)
CategoryRouter.put('/:id',updateCategory)
CategoryRouter.delete('/:id',deleteCategory)

export default CategoryRouter