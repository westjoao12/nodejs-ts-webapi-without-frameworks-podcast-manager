import * as http from 'http';
import {getFilterEpisodes, getListEpisodes} from './controllers/podscasts-controller';
import { Routes } from './routes/routes';
import { HttpMethod } from './utils/http-methods';

const server = http.createServer(async(request: http.IncomingMessage, response: http.ServerResponse) => {
    //QueryString: /api/episode?p=flow
    //Endpoint: http://localhost:3333/api/episode?p=flow
    const [baseUrl, queryString] = request.url?.split('?') ?? ["", ""];


    if(request.method === HttpMethod.GET && baseUrl === Routes.LIST){
        await getListEpisodes(request, response);
    }

    if(request.method === HttpMethod.GET && baseUrl === Routes.EPISODE){
        await getFilterEpisodes(request, response);
    }
}
);

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});