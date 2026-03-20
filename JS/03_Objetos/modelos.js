let usuario = {
    nombre:"Amiel",
    rol: "Estudiante", 
    saludar: function() {
        console.log ("Hola soy" + this.nombre + "soy" + this.rol);
    }
};

usuario.saludar();
usuario.edad = 18;

console.log("Objeto usuario:", usuario)