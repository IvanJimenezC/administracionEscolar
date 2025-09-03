export class Ejercicios {

    fizzBuzz() {
        for (var i = 1; i < 101; i++) {

            if (i % 3 == 0 && i % 5 == 0) {
                console.log('\n' + i + ' fizzbuzz');
            } else if (i % 3 == 0) {
                console.log('\n' + i + ' fizz');
            } else if (i % 5 == 0) {
                console.log('\n' + i + ' buzz');
            } else {
                console.log(i);
            }
        }
    }

    anagrama(palabra1: string, palabra2: string): boolean {

        if (palabra1.length !== palabra2.length) {
            
            return false;

        }
        const limpiar = (texto: string) =>
            texto.toLowerCase().replace(/\s+/g, "").split("").sort().join("");



        return limpiar(palabra1) === limpiar(palabra2);


        /*

        palabra1.toLowerCase();
        const array1: string[] = [...palabra1];
        array1.sort();
        console.log(array1);

        palabra2.toLowerCase();
        const array2: string[] = [...palabra2];
        array2.sort();
        console.log(array2);

        
        
        for (var i = 0; i < array1.length; i++) {
            array1[i] !== array2[i]

            console.log('palabras diferentes');
            return false;

        }*/
    }
}