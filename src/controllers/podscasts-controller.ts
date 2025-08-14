import {IncomingMessage, ServerResponse} from 'http';
import {serviceListEpisodes} from '../services/list-episodes-service';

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
}