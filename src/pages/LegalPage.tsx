import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function LegalPage() {
  return (
    <div className="min-h-screen bg-neutral-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-8">
          <ArrowLeft className="w-4 h-4" />
          Retour à l'accueil
        </Link>

        <h1 className="font-display text-4xl font-bold text-neutral-900 mb-8">Mentions Légales</h1>

        <div className="bg-white rounded-2xl shadow-sm p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 mb-4">Éditeur du site</h2>
            <div className="space-y-2 text-neutral-600">
              <p><strong>BIDENE DEV</strong></p>
              <p>Adresse : Cotonou, Benin - Quartier Cadjehoun, Rue des entrepreneurs</p>
              <p>Téléphone : +229 01 43 45 80 32</p>
              <p>Email : bidenedev@outlook.fr</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 mb-4">Hébergement</h2>
            <div className="space-y-2 text-neutral-600">
              <p>Le site est hébergé par Vercel Inc.</p>
              <p>Adresse : 340 S Lemon Ave #4133, Walnut, CA 91789, USA</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 mb-4">Propriété intellectuelle</h2>
            <p className="text-neutral-600">
              L'ensemble du contenu de ce site (textes, images, vidéos, logos, etc.) est protégé par le droit d'auteur. 
              Toute reproduction, même partielle, est interdite sans autorisation préalable de BIDENE DEV.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 mb-4">Données personnelles</h2>
            <p className="text-neutral-600">
              Les données collectées via le formulaire de contact sont utilisées uniquement pour répondre à vos demandes. 
              Elles ne sont pas transmises à des tiers. Conformément au RGPD, vous disposez d'un droit d'accès, 
              de rectification et de suppression de vos données.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 mb-4">Cookies</h2>
            <p className="text-neutral-600">
              Ce site utilise des cookies techniques nécessaires au bon fonctionnement du site. 
              Aucun cookie de tracking publicitaire n'est utilisé sans votre consentement.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 mb-4">Contact</h2>
            <p className="text-neutral-600">
              Pour toute question relative aux mentions légales, vous pouvez nous contacter à l'adresse : 
              <a href="mailto:bidenedev@outlook.fr" className="text-primary-600 hover:underline ml-1">bidenedev@outlook.fr</a>
            </p>
          </section>
        </div>

        <p className="text-center text-neutral-500 text-sm mt-8">
          Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}
        </p>
      </div>
    </div>
  );
}
