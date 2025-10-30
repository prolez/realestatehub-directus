const axios = require('axios');
const fs = require('fs');

export default (router) => {
    router.get('/search', (req, res) => {
	    axios.get('https://api-adresse.data.gouv.fr/search', { params: req.query })
	    .then(els => {
	    	return res.send(els.data);
	    });
    });
    router.get('/routes', (req, res) => {
	    axios.get('https://routemm.mappy.net/multipath/6.0/routes', { params: req.query })
	    .then(els => {
	    	return res.send(els.data);
	    });
    });
    router.get('/villes-voisines', (req, res) => {
	    axios.get('https://www.villes-voisines.fr/getcp.php', { params: req.query })
	    .then(els => {
	    	return res.send(els.data);
	    });
    });
    router.get('/poi', (req, res) => {
	    let params = '?';
	    params += `center[latitude]=${req.query.latitude}`;
	    params += `&center[longitude]=${req.query.longitude}`;
	    for (const el of JSON.parse(req.query.tags)) { 
	        params += `&theme[]=${el}`;
	    }
			// URL 1 : https://carte.alentoor.fr
			// URL 2 : https://presdecheznous.gogocarto.fr
			// URL 3 : Kel Quartier (fait chier)
            axios.get('https://www.marignan-immobilier.com/kelquartier/getPoi' + params)
            .then(els => {
	    	return res.send(els.data.map(el => { return {'nom':el.nom,'lat':el.lat,'lon':el.lon,'cat':el.theme_2} }));
            });
    });
    router.get('/france-geojson/:code/departement', (req, res) => {
	    const dataDir = '/directus/extensions/endpoints/custom/data/departements';
	    const dirName = fs.readdirSync(dataDir).filter(file => file.startsWith(req.params.code));
	    const fileName = fs.readdirSync(dataDir + '/' + dirName).filter(file => file.startsWith('departement'));
	    return res.send(fs.readFileSync(dataDir + '/' + dirName + '/' + fileName, 'utf8'));
    });
    router.get('/france-geojson/:insee/communes', (req, res) => {
	    const dataDir = '/directus/extensions/endpoints/custom/data/departements';
	    const dirName = fs.readdirSync(dataDir).filter(file => file.startsWith(req.params.insee.substring(0, 2)));
	    const fileName = fs.readdirSync(dataDir + '/' + dirName).filter(file => file.startsWith('communes'));
	    const data = fs.readFileSync(dataDir + '/' + dirName + '/' + fileName, 'utf8');
	    const com = JSON.parse(data).features.filter(p => p.properties.code === req.params.insee);
	    return res.send(com.length ? com[0] : {});
    });
};
