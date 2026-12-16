import { User } from './user.js'; 
import { Donor } from './donor.js'; 
import { Patient } from './patient.js'; 
import { Therapist } from './therapist.js'; 

class UserController {
    constructor() {
        //PUNTO DE RUPTURA
        this.usersArray = this.getUsers();
    }

    async getUsers() {
        try {
            // Pide al backend la lista de todos los usuarios en formato JSON
            const response = await fetch(this.form.action, {
                method: 'GET',
                headers: { 'Accept': 'application/json' }
            });

            if (!response.ok) {
                // El servidor ha respondido con error (no ha devuelto la lista)
                throw new Error('(*) Server error. Please try again later or contact Customer Support (CAW).');
            }
            const result = await response.json();
            console.log(result);
            return result;
        } catch (error) {
            console.error("Request error:", error);
            alert("Server error: Please try again later or contact Customer Support.");
        }
    }
}
    
document.addEventListener('DOMContentLoaded', () => {
    new UserController();
});
