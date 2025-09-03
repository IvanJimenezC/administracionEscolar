import { Grupo } from "../../dto/grupo";

export interface IDireccion extends Document {

    clave: string;
    nombre: string;
    grupos: Grupo[];

}