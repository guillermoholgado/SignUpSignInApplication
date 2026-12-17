import { User } from './user.js'; 
import { Donor } from './donor.js'; 
import { Patient } from './patient.js'; 
import { Therapist } from './therapist.js'; 

class UserController {
    constructor() {
         //PUNTO DE RUPTURA
        //get all users data and store them in an attribute
        this.getUsers();
    }

    async getUsers() {
        try {
            // Pide al backend la lista de todos los usuarios en formato JSON
            const response = await fetch('/SignUpSignInApplication/webresources/entities.user', {
                method: 'GET',
                headers: { 'Accept': 'application/json' }
            });

            if (!response.ok) {
                // El servidor ha respondido con error (no ha devuelto la lista)
                throw new Error(`Response status: ${response.status}`);
            }

            const data = await response.json();
            console.log(data);
            this.usersArray = Array.isArray(data) ? data : [];

            // Recorre el array ya resuelto y añade cada fila al DOM
            const container = document.getElementById('userDataContainer');
            for (const row of this.generateUserRows(this.usersArray)) {
                container.appendChild(row);
            }
            return this.usersArray;
        } catch (error) {
            console.error("Users data request failed, Please try again", error);
            return [];
        }
    }

    // FUNCION GENERADORA generator function to populate each row for the table
    // @param {Array} users Array containing all users data
    *generateUserRows(users) {
        for (const user of users) {
            // CREATE TR ELEMENT
            const tr = document.createElement("tr");
            // CREATE TD ELEMENT FOR ID FIELD
            const tdID = document.createElement("td");
            // ADD USER.ID AS CONTENT FOR THE TD ELEMENT
            tdID.appendChild(document.createTextNode(user.id));
            // ADD TD ELEMENT AS CHILD OF TR ELEMENT
            tr.appendChild(tdID);
            // RETURN TR CONTENT
            yield tr;
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new UserController();
});
