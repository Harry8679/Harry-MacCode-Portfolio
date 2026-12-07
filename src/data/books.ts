export const domaines = [
  "Mathématiques",
  "Physique-chimie",
  "Informatique",
  "Intelligence-Artificielle",
  "Autres",
] as const;

export type Domaine = (typeof domaines)[number];

export type Livre = {
  titre: string;
  domaine: Domaine;
  cover?: string; // chemin dans public/covers/, ex. "/covers/python-vivant.jpg"
  amazon?: string; // lien Amazon, ex. "https://www.amazon.fr/dp/B0XXXXXXXX"
};

// Remplace les liens XXXXXXXXXX par les ASIN réels et les images par tes couvertures.
export const livres: Livre[] = [
  // Mathématiques
  {
    titre: "Maths Vivantes: Le Tout-en-Un 6e à Terminale : cours, méthode V-A-K et 430 exercices corrigés (Brevet, épreuve anticipée, Bac)",
    domaine: "Mathématiques",
    cover: "/covers/maths_base.jpg",
    amazon: "https://www.amazon.fr/Maths-Vivantes-Tout-en-Terminale-exercices/dp/B0H9YWLP37/ref=sr_1_6?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=1SAMVDDX4OBO3&dib=eyJ2IjoiMSJ9.XqAysJaDm_102y4TcZmL_9fkItKhJ0x6LbsFtEvEZGIg-re497SJqxKZzjlluuAryAVGrsyITVvn_p6klCw-eNPGG0EpdChLSbwAKbob04DsGkNf-O7ctKVMHlLoAXCYm9CUdFnye6TD7GSJ5NRI7v3OFI-LzcYciqUCuIkYJjjCe9sLvYnem8o4Fe8RZBkd4qZ_pMyXQPq-TOuy_fDPHeQanX0xN6imWNX7uUrzode6k81XsX6EA7qHYfFNJ695Ik20GBkgKqI4qQDTi5t40qbHaBAK9fpDAurx4B307sE.xrdma6sn9gwuOrYuXkjrXrK3taViwFh_PPXddvgk-mY&dib_tag=se&keywords=Harry+maccode+maths&qid=1796641141&sprefix=harry+maccode+maths%2Caps%2C490&sr=8-6",
  },
  {
    titre: "Apprendre les Maths Autrement : Remise à Niveau : Du Collège au Bac: De Zéro au Bac en Maths — 26 chapitres, 390 exercices corrigés",
    domaine: "Mathématiques",
    cover: "/covers/maths_remise_a_niveau.jpg",
    amazon: "https://www.amazon.fr/Apprendre-Maths-Autrement-chapitres-exercices/dp/B0GXB5MYN9/ref=sr_1_1?crid=15SDIUTCL3F11&dib=eyJ2IjoiMSJ9.uT6XtZCQTXzBQ641WWIiQUTjKKQeP22MN77mr0MrCE81OCO34ZcS_6Otegbilcuz-h_-LYzuPbc8goBprjeuG_aYgOnTUc387nPrwoQYSQ_oie9_EMF0Kgp4n5wLZySpppgtDDcyevXxROoAOKDWgD-8RRXfJLx1ZI9qxZvn1aYTT3v_H0ajxd-jRe2ih1WdiVvzRxOuLa5rfdEoQo7Ae5ScnzYQFQor5uk0SZ5SiK2cxk05zNRT0Ybn7eirjrOXy-aYMdPOrMDnqI6ol6lLmPOW4yuZJQnZPkOvJn38yPM.8SrkFPqDdECH-9P-TkJAcQI8JaTWRuhvzFVP5LVO5v4&dib_tag=se&keywords=remise+a+niveau+math%C3%A9matiques&qid=1796644014&sprefix=remise+a+niveau%2Caps%2C97&sr=8-1",
  },
  {
    titre: "Mathématiques Vivantes – Terminale Édition Excellence: 38 chapitres de cours développés, exemples guidés et 25 exercices corrigés par chapitre",
    domaine: "Mathématiques",
    cover: "/covers/maths_terminale_excellence.jpg",
    amazon: "https://www.amazon.fr/Math%C3%A9matiques-Vivantes-Terminale-Excellence-d%C3%A9velopp%C3%A9s/dp/B0HQDMQWPD/ref=sr_1_12?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=PSP7OVEGHUV8&dib=eyJ2IjoiMSJ9.ebECbbWjCy-raza_bUC_Z5-n0uSogip6jB0JEpUpbeXkeG7trz1zb4spF8E9w3UNpYuh8hnToFVIpCfisRfmsmADRQ_dmzT8KG6-H6pzzzpTb516RS1dA3GV3e7U9XnnnPTBEtGPazsrqh7P_dEYzT-1UE-AbYciCSwLCRcIUYWmcINMroZ_9rG7S9F3j_zkown3uTzs2TWTRTjzgOdBmFj7aprdgHElIyDN5t538aR93Y6fiHp8c6hLdeXvNh1ICx1CWkXw9msRd3FHqkOgJw6V8EvX8PHwffYqAwp1678.bbhmD3ws-bOvrxbpjLvszdNzAdPzTiiU7W4c2nAoaY8&dib_tag=se&keywords=harry+maccode&qid=1796642675&sprefix=harry+maccode%2Caps%2C96&sr=8-12",
  },
  {
    titre: "Mathématiques Terminale - Tome 1 : Analyse: Du Bac aux Grandes Écoles - Cours, 480 exercices corrigés, 40 problèmes niveau concours, 5 annales (Gabon, Cameroun, France) - Édition Ingénieurs",
    domaine: "Mathématiques",
    cover: "/covers/maths_analyse_terminale.jpg",
    amazon: "https://www.amazon.fr/Math%C3%A9matiques-Terminale-exercices-probl%C3%A8mes-Ing%C3%A9nieurs/dp/B0HHRX1KQ3/ref=sr_1_1?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=3K1ZJF58CTJHN&dib=eyJ2IjoiMSJ9.jTATleJuX4tdnk3PTbubUYft7DSiS13vXdNO3tJmEWYadTAAy5w-g-DxHMSb57xiMjdSGngP-wsFpMptx4_reqHrirLMCTfC8zdJIvZPa5TySEk87LfuK-HCDGEBsASG65_G6jvtmwYhhyD7HVZMCDRm6cJFSt7YwC74dmrq6rCcPR16z7amuAi2bHiqolDcHMKB5JNOX6Zr4RR5kRBwq8drh7kaIAR83H64NYCyP6tj-_9Fdvt6IPrmv6N7Tb2cqv8iIc9B4GLHRGOTAxtied3bGkJO7OdGpPAFVnsur4g.IHN1a55s0puav_LikEB7LWfiC4bpSlAYlWVnKCsFsgQ&dib_tag=se&keywords=Math%C3%A9matiques+Terminale+-+Tome+%21&qid=1796643132&sprefix=math%C3%A9matiques+terminale+-+tome+%2Caps%2C77&sr=8-1",
  },
  {
    titre: "Mathématiques Terminale - Tome 2 : Algèbre et Géométrie: Du Bac aux Grandes Écoles - Cours, 380 exercices corrigés, 30 problèmes niveau concours, 4 annales (Gabon, Cameroun) - Édition Ingénieurs",
    domaine: "Mathématiques",
    cover: "/covers/maths_analyse_terminale.jpg",
    amazon: "https://www.amazon.fr/Math%C3%A9matiques-Terminale-G%C3%A9om%C3%A9trie-exercices-Ing%C3%A9nieurs/dp/B0HHT17B5F/ref=sr_1_16?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=PSP7OVEGHUV8&dib=eyJ2IjoiMSJ9.ebECbbWjCy-raza_bUC_Z5-n0uSogip6jB0JEpUpbeXkeG7trz1zb4spF8E9w3UNpYuh8hnToFVIpCfisRfmsmADRQ_dmzT8KG6-H6pzzzpTb516RS1dA3GV3e7U9XnnnPTBEtGPazsrqh7P_dEYzT-1UE-AbYciCSwLCRcIUYWmcINMroZ_9rG7S9F3j_zkown3uTzs2TWTRTjzgOdBmFj7aprdgHElIyDN5t538aR93Y6fiHp8c6hLdeXvNh1ICx1CWkXw9msRd3FHqkOgJw6V8EvX8PHwffYqAwp1678.bbhmD3ws-bOvrxbpjLvszdNzAdPzTiiU7W4c2nAoaY8&dib_tag=se&keywords=harry+maccode&qid=1796642675&sprefix=harry+maccode%2Caps%2C96&sr=8-16",
  },
  {
    titre: "Maths 3e - Mathématiques Vivantes: Tome 2 : Activités géométriques - Programmes France et Gabon, 400 exercices tous corrigés",
    domaine: "Mathématiques",
    cover: "/covers/maths_3eme.jpg",
    amazon: "https://www.amazon.fr/Maths-Math%C3%A9matiques-Activit%C3%A9s-g%C3%A9om%C3%A9triques-Programmes/dp/B0HFLDHJ2J/ref=sr_1_48?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&dib=eyJ2IjoiMSJ9.ebECbbWjCy-raza_bUC_Z_JZy6bipIWobCzZcJeY39PV0yc6EyRC36RrGggpaSZx-4etz1akuaG6YdFX92CbiHAaeZ_XbH2O_Ff_ViOTzKIS4Pua4OzFN5wazqjxeyHzkdGy6T0_HoQssZ6CfBNkKLmtzEhrksx8hh0hBQpW1qwx2Pw--Jft3JpqPNVgUEtyZ3KPu8VRP48cYsx-acmgd93juWBn_WaOKuvMqAg1oZV93Y6fiHp8c6hLdeXvNh1ICx1CWkXw9msRd3FHqkOgJ_4yN6XHZj3DGQ33Fcvu4L8.32ntRhBG5MWqgVBWPUWQhVU2Zw5ED57xnZvZLgudqkc&dib_tag=se&keywords=harry+maccode&qid=1796644178&sr=8-48",
  },
  {
    titre: "Calcul Vivant Junior - Tome 3: Fractions, décimaux, mesures et proportionnalité - Méthode VAK, exercices corrigés pour l'entrée en 6e (10-12 ans)",
    domaine: "Mathématiques",
    cover: "/covers/maths_tome3_cm2.jpg",
    amazon: "https://www.amazon.fr/Calcul-Vivant-Junior-Fractions-proportionnalit%C3%A9/dp/B0H9SQZZJ2/ref=sr_1_46?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&dib=eyJ2IjoiMSJ9.ebECbbWjCy-raza_bUC_Z_JZy6bipIWobCzZcJeY39PV0yc6EyRC36RrGggpaSZx-4etz1akuaG6YdFX92CbiHAaeZ_XbH2O_Ff_ViOTzKIS4Pua4OzFN5wazqjxeyHzkdGy6T0_HoQssZ6CfBNkKLmtzEhrksx8hh0hBQpW1qwx2Pw--Jft3JpqPNVgUEtyZ3KPu8VRP48cYsx-acmgd93juWBn_WaOKuvMqAg1oZV93Y6fiHp8c6hLdeXvNh1ICx1CWkXw9msRd3FHqkOgJ_4yN6XHZj3DGQ33Fcvu4L8.32ntRhBG5MWqgVBWPUWQhVU2Zw5ED57xnZvZLgudqkc&dib_tag=se&keywords=harry+maccode&qid=1796644178&sr=8-46",
  },
  {
    titre: "Le Grand Livre des Défis Mathématiques: 97 problèmes d'élite corrigés — olympiades, Putnam, concours",
    domaine: "Mathématiques",
    cover: "/covers/maths_defis.jpg",
    amazon: "https://www.amazon.fr/Grand-Livre-D%C3%A9fis-Math%C3%A9matiques-olympiades/dp/B0HKHS9FQR/ref=sr_1_28?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&dib=eyJ2IjoiMSJ9.ebECbbWjCy-raza_bUC_Z5-n0uSogip6jB0JEpUpbeXkeG7trz1zb4spF8E9w3UNpYuh8hnToFVIpCfisRfmsgkv5MJ3qHx8dk60nv0mLsW0EfPn5_cLL8gjm1gV_szQDF4CGSEUp4kfu5xtI0SZD5mJK0D1XnMexY2YC0BqqEKFniUeMsWLryjF9GDp9XBkZ3KPu8VRP48cYsx-acmgdwu8ol3qN2rPLDxc5_Wkh9q43RV_gQTzkAyEstclGJh_CnEHw1a9eDubucwOtfp0ZA4vRFrmTuJsluBTjx0q8xQ.hcRqp488v3JjM7YmLYpvubeiSEjb5TX-yswae3565jk&dib_tag=se&keywords=harry+maccode&qid=1796645882&sr=8-28",
  },
  {
    titre: "Probabilités, dénombrements et statistiques Vivants: Comprendre les dénombrements, les probabilités et les statistiques, de zéro jusqu'à l'épreuve du lycée",
    domaine: "Mathématiques",
    cover: "/covers/maths_probabilites_stats_denombrement.jpg",
    amazon: "https://www.amazon.fr/Probabilit%C3%A9s-d%C3%A9nombrements-statistiques-Vivants-probabilit%C3%A9s/dp/B0HTQ5FQW2/ref=sr_1_7?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&dib=eyJ2IjoiMSJ9.ebECbbWjCy-raza_bUC_Z5-n0uSogip6jB0JEpUpbeXkeG7trz1zb4spF8E9w3UNpYuh8hnToFVIpCfisRfmsgkv5MJ3qHx8dk60nv0mLsW0EfPn5_cLL8gjm1gV_szQDF4CGSEUp4kfu5xtI0SZD5mJK0D1XnMexY2YC0BqqEKFniUeMsWLryjF9GDp9XBkZ3KPu8VRP48cYsx-acmgdwu8ol3qN2rPLDxc5_Wkh9q43RV_gQTzkAyEstclGJh_CnEHw1a9eDubucwOtfp0ZA4vRFrmTuJsluBTjx0q8xQ.hcRqp488v3JjM7YmLYpvubeiSEjb5TX-yswae3565jk&dib_tag=se&keywords=harry+maccode&qid=1796645882&sr=8-7",
  },


  // Physique-chimie
  {
    titre: "Physique-Chimie Troisieme: Programme du Gabon - Cours, 133 exercices corriges et 2 sujets de BEPC",
    domaine: "Physique-chimie",
    cover: "/covers/pc_3eme.jpg",
    amazon: "https://www.amazon.fr/Physique-Chimie-Troisieme-Programme-exercices-corriges/dp/B0HJ45K342/ref=sr_1_1?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=1L5K0L1MQGIIR&dib=eyJ2IjoiMSJ9.0avXd4zCob2tFwxxr3qmnA.jz7MWctUaFb-T8FAS-0HP7UOsPv9ufPnc49SsGiAjTE&dib_tag=se&keywords=harry+mccode+physique+chimie&qid=1796648980&sprefix=harry+maccode+physique+chimie%2Caps%2C81&sr=8-1",
  },
  {
    titre: "Physique Terminale spécialité: Tome 1 : cours complet et 132 exercices corrigés — préparation au bac",
    domaine: "Physique-chimie",
    cover: "/covers/physique_terminale.jpg",
    amazon: "https://www.amazon.fr/Physique-Chimie-Troisieme-Programme-exercices-corriges/dp/B0HJ45K342/ref=sr_1_1?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=1L5K0L1MQGIIR&dib=eyJ2IjoiMSJ9.0avXd4zCob2tFwxxr3qmnA.jz7MWctUaFb-T8FAS-0HP7UOsPv9ufPnc49SsGiAjTE&dib_tag=se&keywords=harry+mccode+physique+chimie&qid=1796648980&sprefix=harry+maccode+physique+chimie%2Caps%2C81&sr=8-1",
  },
  {
    titre: "Chimie Terminale spécialité: Tome 2 : cours complet et 110 exercices corrigés — préparation au bac",
    domaine: "Physique-chimie",
    cover: "/covers/chimie_terminale.jpg",
    amazon: "https://www.amazon.fr/Chimie-Terminale-sp%C3%A9cialit%C3%A9-exercices-pr%C3%A9paration/dp/B0HHZVM3BW/ref=sr_1_6?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=3UQPM74DU3DG&dib=eyJ2IjoiMSJ9.Meo2npQ5KeCkNHxHrqMRymRTTUFj9dvQh-vFNeZrutzFofDIW2EULKMF9XzSeSXgx3ZeYZrnTCPNnKtWnRyrPmTX5eCBy_3DdDEQPt5o5DgBQB_1uxdPHOQGeFAUccFu9hBDsL2B5kRjbJeU3zs-wWZVoR8c4XC7RTeqSoaQP20LLgFIBvun5v0-z2JdW8CTgYj-BJqTsKqcDfBTitSkQA.EhKFAt5O4UQxluRVUFd_ts_Z1A34wJcs3g_suCtCOFg&dib_tag=se&keywords=harry+mccode+physique+chimie&qid=1796649124&sprefix=harry+maccode+physique+chimie%2Caps%2C72&sr=8-6",
  },
  {
    titre: "Physique Terminale C et E: Programme du Gabon - Tome 1 : cours complet et 179 exercices corriges",
    domaine: "Physique-chimie",
    cover: "/covers/physique_c_e_terminale.jpg",
    amazon: "https://www.amazon.fr/Physique-Terminale-Programme-exercices-corriges/dp/B0HJ32V8YQ/ref=sr_1_10?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=3UQPM74DU3DG&dib=eyJ2IjoiMSJ9.Meo2npQ5KeCkNHxHrqMRymRTTUFj9dvQh-vFNeZrutzFofDIW2EULKMF9XzSeSXgx3ZeYZrnTCPNnKtWnRyrPmTX5eCBy_3DdDEQPt5o5DgBQB_1uxdPHOQGeFAUccFu9hBDsL2B5kRjbJeU3zs-wWZVoR8c4XC7RTeqSoaQP20LLgFIBvun5v0-z2JdW8CTgYj-BJqTsKqcDfBTitSkQA.EhKFAt5O4UQxluRVUFd_ts_Z1A34wJcs3g_suCtCOFg&dib_tag=se&keywords=harry+mccode+physique+chimie&qid=1796649124&sprefix=harry+maccode+physique+chimie%2Caps%2C72&sr=8-10",
  },
  {
    titre: "Physique Terminale spécialité — 30 sujets type Bac corrigés: Annales progressives et entièrement corrigées · Préparation à l'épreuve du Baccalauréat",
    domaine: "Physique-chimie",
    cover: "/covers/pc_bac.jpg",
    amazon: "https://www.amazon.fr/Physique-Terminale-sp%C3%A9cialit%C3%A9-progressives-Baccalaur%C3%A9at/dp/B0H5JP8HPQ/ref=sr_1_9?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=3UQPM74DU3DG&dib=eyJ2IjoiMSJ9.Meo2npQ5KeCkNHxHrqMRymRTTUFj9dvQh-vFNeZrutzFofDIW2EULKMF9XzSeSXgx3ZeYZrnTCPNnKtWnRyrPmTX5eCBy_3DdDEQPt5o5DgBQB_1uxdPHOQGeFAUccFu9hBDsL2B5kRjbJeU3zs-wWZVoR8c4XC7RTeqSoaQP20LLgFIBvun5v0-z2JdW8CTgYj-BJqTsKqcDfBTitSkQA.EhKFAt5O4UQxluRVUFd_ts_Z1A34wJcs3g_suCtCOFg&dib_tag=se&keywords=harry+mccode+physique+chimie&qid=1796649124&sprefix=harry+maccode+physique+chimie%2Caps%2C72&sr=8-9",
  },
  {
    titre: "Physique-Chimie 3e — Réussir le Brevet: Annales de Physique-Chimie 3e / sous-titre 30 sujets type Brevet corrigés pas à pas — Révision et entraînement au DNB",
    domaine: "Physique-chimie",
    cover: "/covers/pc_brevet.jpg",
    amazon: "https://www.amazon.fr/Physique-Chimie-3e-sous-titre-corrig%C3%A9s-entra%C3%AEnement/dp/B0H5BR244Q/ref=sr_1_12?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=3UQPM74DU3DG&dib=eyJ2IjoiMSJ9.Meo2npQ5KeCkNHxHrqMRymRTTUFj9dvQh-vFNeZrutzFofDIW2EULKMF9XzSeSXgx3ZeYZrnTCPNnKtWnRyrPmTX5eCBy_3DdDEQPt5o5DgBQB_1uxdPHOQGeFAUccFu9hBDsL2B5kRjbJeU3zs-wWZVoR8c4XC7RTeqSoaQP20LLgFIBvun5v0-z2JdW8CTgYj-BJqTsKqcDfBTitSkQA.EhKFAt5O4UQxluRVUFd_ts_Z1A34wJcs3g_suCtCOFg&dib_tag=se&keywords=harry+mccode+physique+chimie&qid=1796649124&sprefix=harry+maccode+physique+chimie%2Caps%2C72&sr=8-12",
  },

  // Informatique
  {
    titre: "Python Vivant — initiation pour débutants",
    domaine: "Informatique",
    cover: "/covers/info_python_debutant.jpg",
    amazon: "https://www.amazon.fr/Apprendre-Python-partant-z%C3%A9ro-reconversion/dp/B0HJZ9ZJMS/ref=sr_1_4?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=3N2E2SI1EW10A&dib=eyJ2IjoiMSJ9.gcb6mhx4Gt7UF9s445WpWYRw6ZEmYMRung7qWBbgFPXOBT1x1kOYouyteY4NzZDbxUNdqi-MnguqdVtH-hqQ43xqooW_vL3uOO8O8oWrmnRMdwAi1O-ZAZC5ZOpkVgSRqZpJgTssKa1eg8zFgmT6UmUyPITksxEVIWfArz7OCUkYi3h8gjCnBGJsxtI_AeJqaDj3h2XNMX-HzkXsKLOeS7PkghRzoRuTeWsS6ukRwkC5EVwKJI1GAJecj41N3oWItktPF1zumWDBx-pieaaZMIA9-7OpOTDGf8ur3faIDio.wIp-rAWq2n9JN_pzQz2K6bCmFT28Rnm1r6u-KKCl3w8&dib_tag=se&keywords=harry+maccode+informatique&qid=1796650185&sprefix=harry+maccode+informatique%2Caps%2C77&sr=8-4",
  },
  {
    titre: "PyMath Vivant: Les mathématiques du collège avec Python — De la 6e à la préparation du Brevet (Tome 1)",
    domaine: "Informatique",
    cover: "/covers/info_python_3eme.jpg",
    amazon: "https://www.amazon.fr/PyMath-Vivant-math%C3%A9matiques-coll%C3%A8ge-pr%C3%A9paration/dp/B0HKNRYR1N/ref=sr_1_8?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=3N2E2SI1EW10A&dib=eyJ2IjoiMSJ9.gcb6mhx4Gt7UF9s445WpWYRw6ZEmYMRung7qWBbgFPXOBT1x1kOYouyteY4NzZDbxUNdqi-MnguqdVtH-hqQ43xqooW_vL3uOO8O8oWrmnRMdwAi1O-ZAZC5ZOpkVgSRqZpJgTssKa1eg8zFgmT6UmUyPITksxEVIWfArz7OCUkYi3h8gjCnBGJsxtI_AeJqaDj3h2XNMX-HzkXsKLOeS7PkghRzoRuTeWsS6ukRwkC5EVwKJI1GAJecj41N3oWItktPF1zumWDBx-pieaaZMIA9-7OpOTDGf8ur3faIDio.wIp-rAWq2n9JN_pzQz2K6bCmFT28Rnm1r6u-KKCl3w8&dib_tag=se&keywords=harry+maccode+informatique&qid=1796650185&sprefix=harry+maccode+informatique%2Caps%2C77&sr=8-8",
  },
  {
    titre: "De la case au code: Apprendre Excel et le code VBA, du CM2 à la terminale — méthode VAK, exercices et corrigés",
    domaine: "Informatique",
    cover: "/covers/info_excel_vba_kid.jpg",
    amazon: "https://www.amazon.fr/case-code-Apprendre-terminale-exercices/dp/B0HL9NS99W/ref=sr_1_2?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=1MYPB3NW713TE&dib=eyJ2IjoiMSJ9.YN26VTZr6MRUwmnsaud5QZH-YDsioBRA1bXePP2QzLLGjHj071QN20LucGBJIEps.vlmWcIHGD-3HzW6o4SOofD7QlTkgsoRBcrNo2Zq04jI&dib_tag=se&keywords=harry+maccode+excel&qid=1796651538&sprefix=harry+maccode+excel%2Caps%2C85&sr=8-2",
  },
  {
    titre: "Data Vivant: De Python au Data Analyst : construis EmploiVivant, ton portfolio déployé en 6 mois — Pandas, SQL, dbt, scikit-learn, Docker, Streamlit",
    domaine: "Informatique",
    cover: "/covers/info_data_python.jpg",
    amazon: "https://www.amazon.fr/Data-Vivant-construis-EmploiVivant-scikit-learn/dp/B0HD7KT6R6/ref=sr_1_17?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=3N2E2SI1EW10A&dib=eyJ2IjoiMSJ9.gcb6mhx4Gt7UF9s445WpWYRw6ZEmYMRung7qWBbgFPXOBT1x1kOYouyteY4NzZDbxUNdqi-MnguqdVtH-hqQ43xqooW_vL3uOO8O8oWrmnRMdwAi1O-ZAZC5ZOpkVgSRqZpJgTssKa1eg8zFgmT6UmUyPITksxEVIWfArz7OCUkYi3h8gjCnBGJsxtI_AeJqaDj3h2XNMX-HzkXsKLOeS7PkghRzoRuTeWsS6ukRwkC5EVwKJI1GAJecj41N3oWItktPF1zumWDBx-pieaaZMIA9-7OpOTDGf8ur3faIDio.wIp-rAWq2n9JN_pzQz2K6bCmFT28Rnm1r6u-KKCl3w8&dib_tag=se&keywords=harry+maccode+informatique&qid=1796650185&sprefix=harry+maccode+informatique%2Caps%2C77&sr=8-17",
  },
  {
    titre: "Node Vivant — Sous le Capot: Tome 1 : Les Origines et le Cœur — V8, libuv, event loop et modules expliqués par la mesure",
    domaine: "Informatique",
    cover: "/covers/info_node_sous_le_capot.jpg",
    amazon: "https://www.amazon.fr/Node-Vivant-Origines-modules-expliqu%C3%A9s/dp/B0HG4V24LB/ref=sr_1_19?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=3N2E2SI1EW10A&dib=eyJ2IjoiMSJ9.gcb6mhx4Gt7UF9s445WpWYRw6ZEmYMRung7qWBbgFPXOBT1x1kOYouyteY4NzZDbxUNdqi-MnguqdVtH-hqQ43xqooW_vL3uOO8O8oWrmnRMdwAi1O-ZAZC5ZOpkVgSRqZpJgTssKa1eg8zFgmT6UmUyPITksxEVIWfArz7OCUkYi3h8gjCnBGJsxtI_AeJqaDj3h2XNMX-HzkXsKLOeS7PkghRzoRuTeWsS6ukRwkC5EVwKJI1GAJecj41N3oWItktPF1zumWDBx-pieaaZMIA9-7OpOTDGf8ur3faIDio.wIp-rAWq2n9JN_pzQz2K6bCmFT28Rnm1r6u-KKCl3w8&dib_tag=se&keywords=harry+maccode+informatique&qid=1796650185&sprefix=harry+maccode+informatique%2Caps%2C77&sr=8-19",
  },
  {
    titre: "Algorithmique Vivante: Pseudo-code et Python, de zéro au niveau avancé",
    domaine: "Informatique",
    cover: "/covers/info_algo.jpg",
    amazon: "https://www.amazon.fr/Algorithmique-Vivante-Pseudo-code-Python-niveau/dp/B0HSQ72QKB/ref=sr_1_2?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=10DE3YKUKA921&dib=eyJ2IjoiMSJ9.ebECbbWjCy-raza_bUC_Z_JZy6bipIWobCzZcJeY39NYiI6i1H69-ic2CBTa-bvc8evUkkS079Spi38a4AgI-Mq284xymyhs77maI144cs5VNLDXudQaRct_oBAnIaJSPm2Zqzz867ixEEa_lQ0ToLmtzEhrksx8hh0hBQpW1qwx2Pw--Jft3JpqPNVgUEtyoQvMBDIPLTiywY6p9yyCGFDFaN8CRmqRxs8SZjKWPU7CgQIvF7cNMVdXmLljuufw_go1ahChRNtK9AkzKWLtaXAVLV0p3U14ZvzSXxQLyoo.dEuS64BWdEwFjbX3rqfeVFjWLiaNOdpARSq2vmm_yLM&dib_tag=se&keywords=harry+maccode&qid=1796652624&sprefix=harry+maccode%2Caps%2C90&sr=8-2",
  },

  // Intelligence Artificielle
  {
    titre: "Comprendre l’intelligence artificielle: Sans maths : comment fonctionnent les LLM, les embeddings, le RAG et les agents",
    domaine: "Intelligence-Artificielle",
    cover: "/covers/ia_comprendre.jpg",
    amazon: "https://www.amazon.fr/Comprendre-lintelligence-artificielle-fonctionnent-embeddings/dp/B0HRT1GY2W/ref=sr_1_1?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=3N2E2SI1EW10A&dib=eyJ2IjoiMSJ9.gcb6mhx4Gt7UF9s445WpWYRw6ZEmYMRung7qWBbgFPXOBT1x1kOYouyteY4NzZDbxUNdqi-MnguqdVtH-hqQ43xqooW_vL3uOO8O8oWrmnRMdwAi1O-ZAZC5ZOpkVgSRqZpJgTssKa1eg8zFgmT6UmUyPITksxEVIWfArz7OCUkYi3h8gjCnBGJsxtI_AeJqaDj3h2XNMX-HzkXsKLOeS7PkghRzoRuTeWsS6ukRwkC5EVwKJI1GAJecj41N3oWItktPF1zumWDBx-pieaaZMIA9-7OpOTDGf8ur3faIDio.wIp-rAWq2n9JN_pzQz2K6bCmFT28Rnm1r6u-KKCl3w8&dib_tag=se&keywords=harry+maccode+informatique&qid=1796650185&sprefix=harry+maccode+informatique%2Caps%2C77&sr=8-1",
  },
  {
    titre: "Agents Vivants: Comprendre, orchestrer et déployer des agents IA en TypeScript avec LangGraph.js",
    domaine: "Intelligence-Artificielle",
    cover: "/covers/ia_agents.jpg",
    amazon: "https://www.amazon.fr/Agents-Vivants-Comprendre-orchestrer-LangGraph-js/dp/B0H9R5LGS7/ref=sr_1_5?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=3N2E2SI1EW10A&dib=eyJ2IjoiMSJ9.gcb6mhx4Gt7UF9s445WpWYRw6ZEmYMRung7qWBbgFPXOBT1x1kOYouyteY4NzZDbxUNdqi-MnguqdVtH-hqQ43xqooW_vL3uOO8O8oWrmnRMdwAi1O-ZAZC5ZOpkVgSRqZpJgTssKa1eg8zFgmT6UmUyPITksxEVIWfArz7OCUkYi3h8gjCnBGJsxtI_AeJqaDj3h2XNMX-HzkXsKLOeS7PkghRzoRuTeWsS6ukRwkC5EVwKJI1GAJecj41N3oWItktPF1zumWDBx-pieaaZMIA9-7OpOTDGf8ur3faIDio.wIp-rAWq2n9JN_pzQz2K6bCmFT28Rnm1r6u-KKCl3w8&dib_tag=se&keywords=harry+maccode+informatique&qid=1796650185&sprefix=harry+maccode+informatique%2Caps%2C77&sr=8-5",
  },
  {
    titre: "IA, Machine Learning et Deep Learning: Comprendre avant de calculer : la carte complète du domaine et des mathématiques qu'il réclame",
    domaine: "Intelligence-Artificielle",
    cover: "/covers/ai_ml_dp.jpg",
    amazon: "https://www.amazon.fr/Machine-Learning-Deep-Comprendre-math%C3%A9matiques/dp/B0HF7SCW1P/ref=sr_1_12?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=3N2E2SI1EW10A&dib=eyJ2IjoiMSJ9.gcb6mhx4Gt7UF9s445WpWYRw6ZEmYMRung7qWBbgFPXOBT1x1kOYouyteY4NzZDbxUNdqi-MnguqdVtH-hqQ43xqooW_vL3uOO8O8oWrmnRMdwAi1O-ZAZC5ZOpkVgSRqZpJgTssKa1eg8zFgmT6UmUyPITksxEVIWfArz7OCUkYi3h8gjCnBGJsxtI_AeJqaDj3h2XNMX-HzkXsKLOeS7PkghRzoRuTeWsS6ukRwkC5EVwKJI1GAJecj41N3oWItktPF1zumWDBx-pieaaZMIA9-7OpOTDGf8ur3faIDio.wIp-rAWq2n9JN_pzQz2K6bCmFT28Rnm1r6u-KKCl3w8&dib_tag=se&keywords=harry+maccode+informatique&qid=1796650185&sprefix=harry+maccode+informatique%2Caps%2C77&sr=8-12",
  },
  {
    titre: "Les Maths de l'IA: Cours, exercices et corrigés : du mécanisme vers la notion, l'ordre inverse du manuel",
    domaine: "Intelligence-Artificielle",
    cover: "/covers/ia_maths.jpg",
    amazon: "https://www.amazon.fr/Maths-lIA-exercices-corrig%C3%A9s-m%C3%A9canisme/dp/B0HF81PZRD/ref=sr_1_27?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=10DE3YKUKA921&dib=eyJ2IjoiMSJ9.ebECbbWjCy-raza_bUC_Z_JZy6bipIWobCzZcJeY39NYiI6i1H69-ic2CBTa-bvc8evUkkS079Spi38a4AgI-Mq284xymyhs77maI144cs5VNLDXudQaRct_oBAnIaJSPm2Zqzz867ixEEa_lQ0ToLmtzEhrksx8hh0hBQpW1qwx2Pw--Jft3JpqPNVgUEtyoQvMBDIPLTiywY6p9yyCGFDFaN8CRmqRxs8SZjKWPU7CgQIvF7cNMVdXmLljuufw_go1ahChRNtK9AkzKWLtaXAVLV0p3U14ZvzSXxQLyoo.dEuS64BWdEwFjbX3rqfeVFjWLiaNOdpARSq2vmm_yLM&dib_tag=se&keywords=harry+maccode&qid=1796652624&sprefix=harry+maccode%2Caps%2C90&sr=8-27",
  },
  {
    titre: "Coder l'IA: Du neurone au Transformer, ligne par ligne : construire un modèle de zéro, sans jamais copier",
    domaine: "Intelligence-Artificielle",
    cover: "/covers/coder_une_ia.jpg",
    amazon: "https://www.amazon.fr/Coder-lIA-neurone-Transformer-construire/dp/B0HF8F48M5/ref=sr_1_1?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=3H09JU1KTK1HA&dib=eyJ2IjoiMSJ9.KiBfZ78TfZt39O8UEI-nAMS7HQP57Ayy9bnO9SF8dmXh_YueUcww5EmGU-e5zN2pxEV_bJ7xtNj1B4GA14M4VtQvaS-fBNc32m1Kj-Fdn15i-NVzqqyRF8hZq-Gvnd4L3C81VwT2VBNa7wPvFsILxqQiZq9tmEF24asuufZ2GP6gbIKmPT5wBMx3pfGOd_oeuNq3USu1cNUi5Y0Dp3a2GENakL7xfr3-CHGpewM1myARdbO3F6D2jL8c-lXYVF5quNdWpXGXo481nSUmBef_Ax7RB-subK58V90clo0nf-A.idI44Ai6VnOuFxTLUNIWLgx4BsVxf51SGeBAMVlgrmE&dib_tag=se&keywords=coder+une+ia&qid=1796654537&sprefix=coder+une+ia%2Caps%2C91&sr=8-1",
  },
  {
    titre: "IA en Production: Déployer, servir, surveiller : Docker, Kubernetes, coûts et incidents réels",
    domaine: "Intelligence-Artificielle",
    cover: "/covers/ia_en_prod.jpg",
    amazon: "https://www.amazon.fr/IA-Production-surveiller-Kubernetes-incidents/dp/B0HF89HN3V/ref=sr_1_3?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=2KCWOLUKL57UO&dib=eyJ2IjoiMSJ9.uOu3fht7x8IbMmQICdjUEJYEKJiMTSdLk_2VTjY5Ki3GjHj071QN20LucGBJIEps.PMngCeMG9GTzHntLRs3oCEnRgHlXGwcVnEGc7SlONEM&dib_tag=se&keywords=harry+mccode+intelligence+artificielle&qid=1796654472&sprefix=harry+maccode+intelligence+artificielle%2Caps%2C83&sr=8-3",
  },


  // Autres
  {
    titre: "Comprendre la cybersécurité: Sans connaissances préalables : menaces, bases techniques, métiers et cadre légal en France",
    domaine: "Autres",
    cover: "/covers/autre_cyber.jpg",
    amazon: "https://www.amazon.fr/Comprendre-cybers%C3%A9curit%C3%A9-connaissances-pr%C3%A9alables-techniques/dp/B0HS2P4CPT/ref=sr_1_3?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=1P9MTP3V9T3HC&dib=eyJ2IjoiMSJ9.ebECbbWjCy-raza_bUC_Z_JZy6bipIWobCzZcJeY39NYiI6i1H69-ic2CBTa-bvcKoQLGGWMZiB2uIXAEitQBC1C-Bgy5i1YEtIywqXRnKy_QGSQUiEnzgIREA3lcUAcPYPJ283p45XH-k2K-C_Fu_Ko1xeOpbO1VY9ysUnjFNSx58_o-13wEJ0zCHxK73D5pwKWKNRn4LzjhJU_EhcJlXYrf3Iy2x-dA95_3UXw_8ORDxNY_pKMyO9LCIEAeMXe-pPicQ0gsYf55yRy58URRN5Ho3zrDjAIE0Oxp53lY-E.26YOF_7wMQjqgUf93R89doipXi-QHbAl8vVPlpqCYl0&dib_tag=se&keywords=harry+maccode&qid=1796654812&sprefix=harry+maccode%2Caps%2C87&sr=8-3",
  },
  {
    titre: "Cryptographie: De l’histoire aux algorithmes modernes",
    domaine: "Autres",
    cover: "/covers/autre_crypto.jpg",
    amazon: "https://www.amazon.fr/Cryptographie-lhistoire-aux-algorithmes-modernes/dp/B0HRKP8HPW/ref=sr_1_4?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=1P9MTP3V9T3HC&dib=eyJ2IjoiMSJ9.ebECbbWjCy-raza_bUC_Z_JZy6bipIWobCzZcJeY39NYiI6i1H69-ic2CBTa-bvcKoQLGGWMZiB2uIXAEitQBC1C-Bgy5i1YEtIywqXRnKy_QGSQUiEnzgIREA3lcUAcPYPJ283p45XH-k2K-C_Fu_Ko1xeOpbO1VY9ysUnjFNSx58_o-13wEJ0zCHxK73D5pwKWKNRn4LzjhJU_EhcJlXYrf3Iy2x-dA95_3UXw_8ORDxNY_pKMyO9LCIEAeMXe-pPicQ0gsYf55yRy58URRN5Ho3zrDjAIE0Oxp53lY-E.26YOF_7wMQjqgUf93R89doipXi-QHbAl8vVPlpqCYl0&dib_tag=se&keywords=harry+maccode&qid=1796654812&sprefix=harry+maccode%2Caps%2C87&sr=8-4",
  },
  {
    titre: "La Bourse de zéro: Des origines au fonctionnement, pour comprendre avant de décider",
    domaine: "Autres",
    cover: "/covers/autre_la_bourse.jpg",
    amazon: "https://www.amazon.fr/Bourse-z%C3%A9ro-origines-fonctionnement-comprendre/dp/B0HT2K32HH/ref=sr_1_5?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=1P9MTP3V9T3HC&dib=eyJ2IjoiMSJ9.ebECbbWjCy-raza_bUC_Z5-n0uSogip6jB0JEpUpbeWp4VYEz-UAPFWBa7-h4hKrKoQLGGWMZiB2uIXAEitQBC1C-Bgy5i1YEtIywqXRnKzbfujKrZ_OM11rzeq6w1AJDF4CGSEUp4kfu5xtI0SZD_Ko1xeOpbO1VY9ysUnjFNSx58_o-13wEJ0zCHxK73D5pwKWKNRn4LzjhJU_EhcJlXYrf3Iy2x-dA95_3UXw_8ORDxNY_pKMyO9LCIEAeMXe-pPicQ0gsYf55yRy58URRN5Ho3zrDjAIE0Oxp53lY-E.WKwdE64FwTMiBuAZqOph0TVFl-t5idQBpJvygXW7R1k&dib_tag=se&keywords=harry+maccode&qid=1796655230&sprefix=harry+maccode%2Caps%2C87&sr=8-5",
  },
  {
    titre: "Gabon Vivant: Le Roman d'une Terre",
    domaine: "Autres",
    cover: "/covers/autre_gabon.jpg",
    amazon: "https://www.amazon.fr/Gabon-Vivant-Roman-dune-Terre/dp/B0HBXGYYVF/ref=sr_1_44?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=1P9MTP3V9T3HC&dib=eyJ2IjoiMSJ9.ebECbbWjCy-raza_bUC_Z5-n0uSogip6jB0JEpUpbeWp4VYEz-UAPFWBa7-h4hKrKoQLGGWMZiB2uIXAEitQBC1C-Bgy5i1YEtIywqXRnKzbfujKrZ_OM11rzeq6w1AJDF4CGSEUp4kfu5xtI0SZD_Ko1xeOpbO1VY9ysUnjFNSx58_o-13wEJ0zCHxK73D5pwKWKNRn4LzjhJU_EhcJlXYrf3Iy2x-dA95_3UXw_8ORDxNY_pKMyO9LCIEAeMXe-pPicQ0gsYf55yRy58URRN5Ho3zrDjAIE0Oxp53lY-E.WKwdE64FwTMiBuAZqOph0TVFl-t5idQBpJvygXW7R1k&dib_tag=se&keywords=harry+maccode&qid=1796655230&sprefix=harry+maccode%2Caps%2C87&sr=8-44",
  },
  {
    titre: "Les Héros du Gabon: De la résistance aux stades : 149 destins gabonais racontés aux écoliers",
    domaine: "Autres",
    cover: "/covers/autre_heros_du_gabon.jpg",
    amazon: "https://www.amazon.fr/H%C3%A9ros-Gabon-r%C3%A9sistance-gabonais-racont%C3%A9s/dp/B0HDYNF7RL/ref=sr_1_48?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=1P9MTP3V9T3HC&dib=eyJ2IjoiMSJ9.ebECbbWjCy-raza_bUC_Z5-n0uSogip6jB0JEpUpbeWp4VYEz-UAPFWBa7-h4hKrKoQLGGWMZiB2uIXAEitQBC1C-Bgy5i1YEtIywqXRnKzbfujKrZ_OM11rzeq6w1AJDF4CGSEUp4kfu5xtI0SZD_Ko1xeOpbO1VY9ysUnjFNSx58_o-13wEJ0zCHxK73D5pwKWKNRn4LzjhJU_EhcJlXYrf3Iy2x-dA95_3UXw_8ORDxNY_pKMyO9LCIEAeMXe-pPicQ0gsYf55yRy58URRN5Ho3zrDjAIE0Oxp53lY-E.WKwdE64FwTMiBuAZqOph0TVFl-t5idQBpJvygXW7R1k&dib_tag=se&keywords=harry+maccode&qid=1796655230&sprefix=harry+maccode%2Caps%2C87&sr=8-48",
  },
  {
    titre: "Réveille-toi, Afrique: Un ingénieur gabonais face au réel",
    domaine: "Autres",
    cover: "/covers/autre_reveille_toi_afrique.jpg",
    amazon: "https://www.amazon.fr/R%C3%A9veille-toi-Afrique-ing%C3%A9nieur-gabonais-face/dp/B0H9DN5HVN/ref=sr_1_1?__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=2R1836RMMCST1&dib=eyJ2IjoiMSJ9.boVlAvD4rMOo--GqsO902O8CDVCg2bkTp0XHNyopyY1VnJiC6qDaYfLkZbzsznieA1oCt1MuOQZJt348jKo78GP7UlpOGmNjC0gbculbuXlX4LkMtepMoVlftXGBqpegfwX2n0u2wrdh_WAiejY1_o-yM7V2TGu_RmAalLWDyDoHY9yStoP4hFBGK_wo7dj4GJf6_elCpl8VzLJc-JnoKc0ZQuOerCndPBrQ625VVO4.gwwM0sKdCbjcWltD63TADBlMfeS3w_eo5Au7UteOCAg&dib_tag=se&keywords=reveille+toi+afrique&qid=1796655655&sprefix=reveille+toi+afrique%2Caps%2C101&sr=8-1",
  },
];