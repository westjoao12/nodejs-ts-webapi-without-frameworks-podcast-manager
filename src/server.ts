import * as http from 'http';
import {getFilterEpisodes, getListEpisodes} from './controllers/podscasts-controller';
import { Routes } from './routes/routes';

const server = http.createServer(async(req: http.IncomingMessage, res: http.ServerResponse) => {
    //QueryString: /api/episode?p=flow
    //Endpoint: http://localhost:3333/api/episode?p=flow
    const [baseUrl, queryString] = req.url?.split('?') ?? ["", ""];


    if(req.method === 'GET' && baseUrl === Routes.LIST){
        await getListEpisodes(req, res);
    }

    if(req.method === 'GET' && baseUrl === Routes.EPISODE){
        await getFilterEpisodes(req, res);
    }
}
);

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});