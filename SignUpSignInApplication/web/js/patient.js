import { User } from './user.js';

class Patient extends User {
    constructor(userData, birthday, emergencyContactName, emergencyContactPhone, appointments = []) {
        super(
            userData.id,
            userData.zip,
            userData.phone,
            userData.city,
            userData.email,
            userData.firstName,
            userData.lastName,
            userData.middleInitial,
            userData.password,
            'patient',
            userData.state,
            userData.street
        );
        this.birthday = birthday;
        this.emergencyContactName = emergencyContactName;
        this.emergencyContactPhone = emergencyContactPhone;
        this.appointments = appointments; 
    }

    static fromJSON(json) {
        //protege el método para que, si json es null o undefined, devuelva null en lugar de fallar.
        if (!json) return null;
        //comprueba si json.appointments es un array; si lo es, lo usa, y si no 
        //(por ejemplo si viene null o no existe), crea uno
        const appointments = Array.isArray(json.appointments) ? json.appointments : [];

        return new Therapist(
            json,
            json.specialty,
            json.licenseNumber,
            json.isAvailable ?? true,
            appointments
        );
    }
}

export { Patient };

