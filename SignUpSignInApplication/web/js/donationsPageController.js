import { Donation } from './donation.js';
import { Donor } from './donor.js';

class DonationsPageController {
    constructor() {
        // get all donors' data and store them in an attribute
        this.donorsArray = this.getDonors();
        //iterate 
        for (const donor of this.generateDonorRows(donorsArray))
            document.getElementById('donorDataContainer').appendChild(donor);
    }
    /**
     * Fetch data for all donors (with their donations) from server side
     * and return it as JSON.
     * @returns {data}
     */
    async getDonors() {
        try {
            const response = await fetch('/SignUpSignInApplication/webresources/entities.donor', {
                method: 'GET',
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }
            const data = await response.json();
            console.log(data);
            return data;
        } catch (error) {
            console.log('Donors data request failed. Please try again.');
        }
    }
    /**
     * Generator function to populate each row for the table
     * @param {type} donors Array containing all donors data 
     * @returns {Generator}
     */
    *generateDonorRows(donors){
        for (const donor of donors){
            //create TR element
            const tr = document.createElement("tr");
            //create TD element for ID field
            const tdID = document.createElement("td");
            //Add donor.id as content for the td element
            tdID.appendChild(document.createTextNode(donor.userId));
            //Add td element as child of tr element
            tr.appendChild(tdID);
            //Returntr content
            yield tr;
        }
    }
}
document.addEventListener('DOMContentLoaded', () => {
    const controller = new DonationsPageController();
});