import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-neutral-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-8">
          <ArrowLeft className="w-4 h-4" />
          Retour à l'accueil
        </Link>

        <h1 className="font-display text-4xl font-bold text-neutral-900 mb-8">Politique de Confidentialité</h1>

        <div className="bg-white rounded-2xl shadow-sm p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 mb-4">Introduction</h2>
            <p className="text-neutral-600">
              BIDENE DEV s'engage à protéger vos données personnelles. Cette politique de confidentialité 
              explique comment nous collectons, utilisons et protégeons vos informations lorsque vous utilisez notre site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 mb-4">Données collectées</h2>
            <div className="space-y-3 text-neutral-600">
              <p>Nous collectons uniquement les données que vous nous fournissez volontairement via :</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Le formulaire de contact (nom, email, téléphone, message)</li>
                <li>Les cookies techniques nécessaires au fonctionnement du site</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 mb-4">Utilisation des données</h2>
            <div className="space-y-3 text-neutral-600">
              <p>Vos données sont utilisées pour :</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Répondre à vos demandes de contact</li>
                <li>Vous envoyer des devis ou informations sur nos services</li>
                <li>Améliorer nos services</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 mb-4">Protection des données</h2>
            <p className="text-neutral-600">
              Nous mettons en œuvre des mesures de sécurité appropriées pour protéger vos données 
              contre tout accès non autorisé, modification, divulgation ou destruction. 
              Vos données ne sont pas transmises à des tiers sans votre consentement explicite.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 mb-4">Vos droits (RGPD)</h2>
            <div className="space-y-3 text-neutral-600">
              <p>Conformément au Règlement Général sur la Protection des Données, vous disposez des droits suivants :</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Droit d'accès à vos données</li>
                <li>Droit de rectification</li>
                <li>Droit à l'effacement</li>
                <li>Droit à la portabilité</li>
                <li>Droit d'opposition</li>
              </ul>
              <p>Pour exercer ces droits, contactez-nous à : bidenedev@outlook.fr</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 mb-4">Cookies</h2>
            <p className="text-neutral-600">
              Notre site utilise des cookies techniques nécessaires au bon fonctionnement du site. 
              Ces cookies ne collectent aucune information personnelle et ne sont pas utilisés à des fins de suivi publicitaire.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 mb-4">Durée de conservation</h2>
            <p className="text-neutral-600">
              Vos données sont conservées uniquement le temps nécessaire pour répondre à votre demande 
              et pendant une durée maximale de 3 ans après notre dernier contact, conformément aux obligations légales.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 mb-4">Contact</h2>
            <p className="text-neutral-600">
              Pour toute question relative à cette politique de confidentialité, contactez-nous à :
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
