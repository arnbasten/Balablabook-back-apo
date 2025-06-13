import { Router } from 'express';
import * as authController from '../controllers/auth.controller';

const router = Router();

router.post('/register', authController.register);
router.post('/login', authController.login);


export default router;

// On va se connecter avec email + mdp 
// La méthode de login, va vérifier que le couple email/mdp est bon
// Si c'est le cas on génère un token JWT qu'on renvoit dans la réponse json
// Le front ensuite stock ce token en localStorage 
// Et à chaque requête vers l'API, on envoie ce token dans le header Authorization
// Authorization: Bearer <token>
// Le back, doit mettre en place un middleware qui permet de récupérer ce token sur toutes les routes authentifiées
// Si ce token n'est pas présent ou invalide, on renvoie une erreur 401 Unauthorized
// Sinon, on passe au middleware suivant (typiquement le contrôleur de la route demandée) en lui donnant l'utilisateur
// authentifié dans la requête
// Depuis la méthode de controller, on pourra accéder à l'user avec quelqu'une chose : req.user
// Et donc l'utiliser pour faire des requêtes vers la BDD spécifiques à l'utilisateur