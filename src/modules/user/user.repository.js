let usuarios = [
    {id: 1, nombre: "Juan", email: "juanelcapo@gmail.com"},
    {id: 2, nombre: "Pablo", email: "pablolindo@gmail.com"},
    {id: 3, nombre: "Claudio", email: "claudioMalo@gmail.com"},
    {id: 4, nombre: "Ana", email: "anagenia@gmail.com"},
    {id: 5, nombre: "Lucas", email: "lucaspro@gmail.com"},
    {id: 6, nombre: "Maria", email: "mariacrack@gmail.com"},
    {id: 7, nombre: "Diego", email: "diegote@gmail.com"},
    {id: 8, nombre: "Laura", email: "lauritaok@gmail.com"},
    {id: 9, nombre: "Bruno", email: "brunito@gmail.com"},
    {id: 10, nombre: "Sofia", email: "sofisofi@gmail.com"}
];

//read
export function obtenerUsuarios() {
    return usuarios;
}


export function obtenerUsuarioPorId(id) {

    return usuarios.find(usuario => usuario.id === id);
}


export function obtenerUsuarioPorNombre(nombre) {

    return usuarios.find(usuario => usuario.nombre.toLowerCase() === nombre.toLowerCase());

}

export function obtenerUsuarioPorEmail(email) {

    return usuarios.find(usuario => usuario.email.toLowerCase() === email.toLowerCase());

}



//create
export function crearUsuario(nombre, email) {

    const nuevoUsuario = {
        id: usuarios.length + 1,
        nombre,
        email
    };

    usuarios.push(nuevoUsuario);

    return nuevoUsuario;
}


//delete


export function eliminarUsuario(id) {

    usuarios = usuarios.filter(u => u.id !== id);

    return true;
}



//UPDATE

export function actualizarUsuario(id, datosLimpios) {
    let usuarioModificado = null;

    usuarios = usuarios.map(u => {
        if (u.id === id) {
          
            usuarioModificado = {
                ...u,
                ...datosLimpios 
            };
            return usuarioModificado; 
        }
        return u; 
    });

    return usuarioModificado;
}
