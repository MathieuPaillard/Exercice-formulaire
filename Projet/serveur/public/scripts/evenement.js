// public/scripts/evenement.js
import Formulaire from './formulaire.js';

const formulaire = new Formulaire('formulaire');

formulaire.formulaireHTML.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = formulaire.getAnswers();

    try {
        const res = await fetch('/api/utilisateurs', { // relative path : pas besoin de localhost:3000 si servi par Express
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (!res.ok) {
            const err = await res.json().catch(() => ({ error: res.statusText }));
            throw new Error(err.error || res.statusText);
        }

        const created = await res.json();
        console.log('Utilisateur inséré :', created);
        alert('Enregistré avec succès !');
        formulaire.formulaireHTML.reset();
    } catch (error) {
        console.error(error);
        alert('Erreur : ' + error.message);
    }
});

// code hover/show déjà présent (tu peux le garder)
const divChamp = document.getElementsByClassName("champ");
const sectionchamp = document.getElementsByClassName("section-champs");
if (sectionchamp[0]) {
    sectionchamp[0].addEventListener('mouseover', () => {
        for (let i = 0; i < divChamp.length; i++) {
            divChamp[i].classList.remove("hide");
            divChamp[i].classList.add("show");
        }
    });

    sectionchamp[0].addEventListener('mouseout', () => {
        for (let i = 0; i < divChamp.length; i++) {
            divChamp[i].classList.remove("show");
            divChamp[i].classList.add("hide");
        }
    });
}
