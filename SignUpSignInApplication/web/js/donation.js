class Donation {
    constructor(id, amount, currency, frequency, status, paymentMethod, createdAt, donorId) {
        this.id = id;
        this.amount = amount;
        this.currency = currency;
        this.frequency = frequency;
        this.status = status;
        this.paymentMethod = paymentMethod;
        this.createdAt = createdAt;
        this.donorId = donorId;
    }

    // ==================== JSON ====================
    static fromJSON(json) {
        if (!json) return null;

        return new Donation(
            json.id,
            json.amount,
            json.currency,
            json.frequency,
            json.status,
            json.paymentMethod,
            json.createdAt,
            json.donorId ?? null
        );
    }

    toJSON() {
        return {
            id: this.id,
            amount: this.amount,
            currency: this.currency,
            frequency: this.frequency,
            status: this.status,
            paymentMethod: this.paymentMethod,
            createdAt: this.createdAt,
            donorId: this.donorId
        };
    }

    // ==================== XML =====================
    static fromXML(xml) {
        if (!xml) return null;

        const doc = typeof xml === 'string'
            ? new DOMParser().parseFromString(xml, 'application/xml')
            : xml;

        const node = doc.querySelector('donation') || doc;
        const getValue = (tag) => node.querySelector(tag)?.textContent ?? null;

        const id = getValue('id');
        const amount = getValue('amount');
        const donorUserId = node.querySelector('donorId > userId')?.textContent;

        return new Donation(
            id ? Number(id) : null,
            amount ? Number(amount) : 0,
            getValue('currency'),
            getValue('frequency'),
            getValue('status'),
            getValue('paymentMethod'),
            getValue('createdAt'),
            donorUserId ? { userId: Number(donorUserId) } : null
        );
    }

    toXML() {
        return `
            <donation>
                ${this.id ? `<id>${this.id}</id>` : ''}
                <amount>${this.amount}</amount>
                <currency>${this.currency}</currency>
                <frequency>${this.frequency}</frequency>
                <status>${this.status}</status>
                <paymentMethod>${this.paymentMethod}</paymentMethod>
                ${this.createdAt ? `<createdAt>${this.createdAt}</createdAt>` : ''}
                ${this.donorId ? `<donorId><userId>${this.donorId.userId}</userId></donorId>` : ''}
            </donation>
        `.trim();
    }
}

export { Donation };
