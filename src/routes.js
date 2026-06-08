import { Router } from "express";
import * as userController from "./modules/user/user.controller.js";

const router = Router();


//CRUD



//CREATE
router.post("/usuarios/registrar", userController.crearUsuario);



//READ
router.get("/usuarios", userController.obtenerUsuarios);
router.get("/usuarios/nombre/:nombre", userController.obtenerUsuarioPorNombre);
router.get("/usuarios/id/:id", userController.obtenerUsuarioPorId);



//UPDATE
router.patch("/usuarios/id/:id", userController.actualizarUsuario);




//DELETE
router.delete("/usuarios/id/:id", userController.eliminarUsuario);





export default router;