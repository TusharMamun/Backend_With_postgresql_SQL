
import { Router } from "express";

import { createdUserByController } from "./user.controller";

const router =Router()
router.post('/',createdUserByController.creatUser)
router.get('/',createdUserByController.getAllUser)
router.get('/:id',createdUserByController.getSingleUser)
router.put('/:id',createdUserByController.UPdateUser)
router.delete('/:id' , createdUserByController.DeletUserData)






export const userRout = router