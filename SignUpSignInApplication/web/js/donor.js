import { User } from './user.js';

class Donor extends User {
    constructor(userData, donorType, companyName, taxId, donations = []) {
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
            'donor',
            userData.state,
            userData.street
        );
        this.donorType = donorType;
        this.companyName = companyName;
        this.taxId = taxId;
        this.donations = donations;
    }

    static fromJSON(json) {
        //protege el método para que, si json es null o undefined, devuelva null 
        //en lugar de fallar.
        if (!json) return null;
        //comprueba si json.donations es un array; si lo es, lo usa, y si no 
        //(por ejemplo si viene null o no existe), crea uno
        const donations = Array.isArray(json.donations) ? json.donations : [];

        return new Donor(
            json,
            json.donorType,
            json.companyName,
            json.taxId,
            donations
        );
    }
}

export { Donor };