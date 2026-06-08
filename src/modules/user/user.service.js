import * as userRepository from "./user.repository.js";


export function obtenerUsuarios() {
    return userRepository.obtenerUsuarios();
}


export function obtenerUsuarioPorId(id) {

    const usuario= userRepository.obtenerUsuarioPorId(id);

    if(!usuario) {
        throw new Error("Usuario no encontrado");

    }

    return usuario;

}



export function obtenerUsuarioPorNombre(nombre) {
    const nombreUsuario = userRepository.obtenerUsuarioPorNombre(nombre);

    if(!nombreUsuario) {
        throw new Error(`Usuario con nombre ${nombre} no encontrado`);
    }

    return nombreUsuario;
}


//POST

export function crearUsuario(nombre,email) {

    const usuarioExistente = userRepository.obtenerUsuarioPorEmail(email);

    if(usuarioExistente) {
        throw new Error("Email ya registrado, por favor ingrese otro");
    }

    if(!nombre || !email) {
        throw new Error("Nombre y email son requeridos");
    }

    const nuevoUsuario = userRepository.crearUsuario(nombre, email);

    return nuevoUsuario;
   

}


export function eliminarUsuario(id) {

    const usuarioExistente = userRepository.obtenerUsuarioPorId(id);

    if (!usuarioExistente) {
        throw new Error("Usuario no encontrado")
    }


    const eliminarUsuario = userRepository.eliminarUsuario(id);

    return eliminarUsuario;


}

//UPDATE

export function actualizarUsuario(id, datosNuevos) {

    const usuarioExistente = userRepository.obtenerUsuarioPorId(id);

    if (!usuarioExistente) {
        throw new Error("usuario no encontrado")
    }

    const { nombre, email } = datosNuevos;
    const datosLimpios = {};

    if (nombre !== undefined) {
        if (typeof nombre !== 'string' || !nombre.trim()) {

            throw new Error("datos invalidos")

        }
    

    const soloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
        if (!soloLetras.test(nombre.trim())) {
            
            throw new Error("datos invalidos");
        }
        
        datosLimpios.nombre = nombre.trim();
    }

    if (email !== undefined) {
        if (typeof email !== 'string' || !email.trim()) {
        
            throw new Error("datos invalidos");
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            throw new Error("datos invalidos");
        }

        const emailFormateado = email.trim().toLowerCase();
        const usuarioConEseEmail = userRepository.obtenerUsuarioPorEmail(emailFormateado);
        
        if (usuarioConEseEmail && usuarioConEseEmail.id !== id) {
            throw new Error("email duplicado");
        }

        datosLimpios.email = emailFormateado;
    }

    return userRepository.actualizarUsuario(id, datosLimpios);
}