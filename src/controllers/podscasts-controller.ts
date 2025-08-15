import {IncomingMessage, ServerResponse} from 'http';
import {serviceListEpisodes} from '../services/list-episodes-service';
import { serviceFilterEpisodes } from '../services/filter-episodes-service';

export const getListEpisodes = async (
    req: IncomingMessage, 
    res: ServerResponse
) => {
    const content = await serviceListEpisodes();

    if (!content) {
        res.writeHead(404, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({ error: 'Episodes not found' }));
        return;
    }
    
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify(content));
};

export const getFilterEpisodes = async (req: IncomingMessage, res: ServerResponse) => {
    const queryString = req.url?.split('?')[1] || '';
    const params = new URLSearchParams(queryString);
    const p = params.get('p') || '';

    console.log(`queryString: ${queryString}`);
    console.log(`param p: ${p}`);

    if (!p) {
        res.writeHead(400, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({ error: 'Parameter "p" is required' }));
        return;
    }
    
    const content = await serviceFilterEpisodes(p);

    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify(content));
};