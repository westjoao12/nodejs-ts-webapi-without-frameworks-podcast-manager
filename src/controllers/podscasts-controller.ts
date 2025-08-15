import {IncomingMessage, ServerResponse} from 'http';
import {serviceListEpisodes} from '../services/list-episodes-service';
import { serviceFilterEpisodes } from '../services/filter-episodes-service';
import { StatusCode } from '../utils/status-code';
import { ContentType } from '../utils/content-type';

export const getListEpisodes = async (
    req: IncomingMessage, 
    res: ServerResponse
) => {
    const content = await serviceListEpisodes();

    if (!content) {
        res.writeHead(StatusCode.NOT_FOUND, {'Content-Type': ContentType.JSON});
        res.end(JSON.stringify({ error: 'Episodes not found' }));
        return;
    }
    
    res.writeHead(StatusCode.OK, {'Content-Type': ContentType.JSON});
    res.end(JSON.stringify(content));
};

export const getFilterEpisodes = async (req: IncomingMessage, res: ServerResponse) => {
       
    const content = await serviceFilterEpisodes(req, res);

    res.writeHead(StatusCode.OK, {'Content-Type': ContentType.JSON});
    res.end(JSON.stringify(content));
};