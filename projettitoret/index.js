// theme toggle logic
const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
    // set initial icon based on current theme
    themeToggle.textContent = document.body.classList.contains('light-theme') ? '🌙' : '☀️';
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        themeToggle.textContent = document.body.classList.contains('light-theme') ? '🌙' : '☀️';
    });
}

// optional CV form submission handler
const cvForm = document.getElementById("formCV");
if (cvForm) {
    cvForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let nom = document.getElementById("nom").value;
        let email = document.getElementById("email").value;

        if (nom !== "" && email !== "") {
            alert("Merci " + nom + "! Le téléchargement commence maintenant.....");
            telechargerCV(nom, email);
        }
    });
}

function telechargerCV(nom, email) {
    // Contenu du CV formaté
    const cvContent = `
CURRICULUM VITAE

NOM: Soro Lenissongui (leni)
EMAIL: ${email}
LOCALISATION: Korhogo, Côte d'Ivoire
TÉLÉPHONE: +225 07 02 39 12 13 / +225 05 65 12 09 63

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FORMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📚 Licence en Informatique (3ème année)
Cursus: MPC (Mathématiques, Physique-Chimie) → Informatique

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
COMPÉTENCES TECHNIQUES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✓ Langages Web: HTML5, CSS3, JavaScript
✓ Développement Full-Stack
✓ Sites E-commerce & Boutiques en Ligne
✓ Systèmes de Paiement
✓ Formulaires Avancés
✓ Responsive Design & Mobile First
✓ Programmation Python Avancée
✓ Administration Linux & DevOps de Base
✓ Design & Création de Portfolio Moderne

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PROJETS RÉALISÉS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔹 Portfolio & Sites E-commerce
   - Création de sites professionnels modernes
   - Solutions de commerce électronique complètes

🔹 Développement Full-Stack
   - Applications web complètes (Frontend + Backend)
   - Gestion de bases de données

🔹 Administration & Infrastructure
   - Administration Linux
   - DevOps de base

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OBJECTIFS PROFESSIONNELS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 Devenir un développeur complet et polyvalent
🎯 Contribuer à des projets innovants
🎯 Mener des projets du concept à la production
🎯 Explorer les nouvelles technologies

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CENTRES D'INTÉRÊT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💻 Innovation digitale
🌐 Développement web
🚀 Nouvelles technologies
📱 Mobile & Responsive Design
🐍 Python & Programmation

Document généré le: ${new Date().toLocaleDateString('fr-FR')}
    `;

    // Créer un blob du contenu
    const blob = new Blob([cvContent], { type: 'text/plain;charset=utf-8' });

    // Créer un lien de téléchargement
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'CV-Lenissongui-Soro.txt';

    // Déclencher le téléchargement
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Libérer la mémoire
    URL.revokeObjectURL(link.href);
}