// public/scripts/formulaire.js
export default class Formulaire {
    constructor(id) {
        this.id = id;
        this.formulaireHTML = document.getElementById(this.id);
    }

    // Renvoie un objet { nom: '...', prenom: '...', ... }
    getAnswers() {
        const fd = new FormData(this.formulaireHTML);
        const obj = {};
        fd.forEach((value, key) => {
            obj[key] = value;
        });
        return obj;
    }
}
