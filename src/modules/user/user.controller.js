import * as userService from "./user.service.js";


export function obtenerUsuarios(req, res) {

    const usuarios = userService.obtenerUsuarios();

    res.json(usuarios);
}


export function obtenerUsuarioPorId(req, res) {

    try {

        const id = Number(req.params.id);

        if (isNaN(id)) {
            return res.status(404).json({msj: "ID invalido, introduce un numero"});
        }


        const usuario = userService.obtenerUsuarioPorId(id);

        res.json(usuario);


    } catch (error) {
        
        if (error.message === "Usuario no encontrado") {
            return res.status(404).json({ msj: "Usuario no encontrado" });
        }



        console.error("Error:", error);
        res.status(500).json( {msj: "Error de servidor" });
    }
}


export function obtenerUsuarioPorNombre(req, res) {

    try {

        const nombre = req.params.nombre;
        const usuario = userService.obtenerUsuarioPorNombre(nombre.trim());


        if (!nombre || nombre.trim() === "") {
            return res.status(404).json({msj: "Nombre de usuario no ingresado"})
        }

        if (!usuario) {
            return res.status(404).json({msj: "Usuario no encontrado"});
        }



        res.json(usuario);

    } catch (error) {

        res.status(500).json({msj: "Error de servidor"});

}}


export function crearUsuario(req, res) {

    try {

        const {nombre, email} = req.body;

        if (!nombre || !nombre.trim() || !email || !email.trim()) {
            return res.status(404).json({msj: "Nombre y email son requeridos"})}

        const soloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!soloLetras.test(nombre.trim())) {
            return res.status(400).json({ msj: "Nombre inválido." });
        }
        if (!emailRegex.test(email.trim())) {
            return res.status(400).json({ msj: "Email inválido." });
        }


        const usuario = userService.crearUsuario(nombre.trim(), email.trim().toLowerCase());

        return res.status(200).json({ mensaje: "Usuario actualizado con éxito", usuario: usuarioActualizado });


    } catch (error) {

        res.status(404).json({msj: error.message});
    }
}


//delete

export function eliminarUsuario(req, res) {

    try {

        const id = Number(req.params.id);

        if (isNaN(id)) {
            return res.status(400).json({msj: "ID invalido, introduce un numero"});
        }

        userService.eliminarUsuario(id);


        res.status(200).json({msj: "Usuario eliminado con exito"});



    } catch (error) {

        if (error.message === "Usuario no encontrado") {
            return res.status(404).json({ msj: "Usuario no encontrado"})
        }

        res.status(500).json({msj: "Error de servidor"});


    };
}
    




export function actualizarUsuario(req, res) {

    try {

        const id = Number(req.params.id);

        if (isNaN(id)) {
            return res.status(400).json({
                msj: "ID invalido, introduce un numero"
            });
        }

        if (!id) {
            return res.status(400).json({msj: "No se encuentra este ID"})
        }

        const datosNuevos = req.body;

        const usuarioActualizado =
            userService.actualizarUsuario(id, datosNuevos);

        return res.status(200).json({
            msj: "Usuario actualizado correctamente",
            usuario: usuarioActualizado
        });

    } catch (error) {

        if (error.message === "datos invalidos") {
            return res.status(400).json({
                msj: "los datos enviados son inválidos"
            });
        }

        if (error.message === "usuario no encontrado") {
            return res.status(404).json({
                msj: "El usuario no existe"
            });
        }

        if (error.message === "email duplicado") {
            return res.status(409).json({
                msj: "el correo ya está en uso"
            });
        }

        console.error("Error:", error);

        return res.status(500).json({
            msj: "Error de servidor"
        });
        console.error("Error: ", error)
    }
}
    


