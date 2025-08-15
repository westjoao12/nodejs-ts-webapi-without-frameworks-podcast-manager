export enum StatusCode {
    OK = 200,// 200 OK - Requisição bem-sucedida
    CREATED = 201, // 201 Created - Recurso criado com sucesso
    BAD_REQUEST = 400, // 400 Bad Request - Requisição inválida
    UNAUTHORIZED = 401, // 401 Unauthorized - Não autorizado
    FORBIDDEN = 403, // 403 Forbidden - Proibido
    NOT_FOUND = 404, // 404 Not Found - Recurso não encontrado
    // ... adicionar mais status codes aqui
    }