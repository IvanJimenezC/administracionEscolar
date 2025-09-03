"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Direccion = void 0;
class Direccion {
    /**
     *
     */
    constructor(clave, nombre) {
        this.grupos = [];
        this.clave = clave;
        this.nombre = nombre;
    }
    agregarGrupo(grupo) {
        this.grupos.push(grupo);
    }
    promedioPorGrupo() {
        return this.grupos.map((grupo) => ({
            //   claveGrupo: grupo["claveGrupo"], // uso index para acceder porque es private
            grado: grupo["grado"],
            grupo: grupo["grupo"],
            promedio: grupo.promedioPorGrupo(),
        }));
    }
}
exports.Direccion = Direccion;
//# sourceMappingURL=direccion.js.map