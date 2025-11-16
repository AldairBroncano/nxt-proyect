"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const client_dynamodb_1 = require("@aws-sdk/client-dynamodb");
const lib_dynamodb_1 = require("@aws-sdk/lib-dynamodb");
const uuid_1 = require("uuid");
const client = new client_dynamodb_1.DynamoDBClient({ region: "us-east-2" });
const handler = async (event) => {
    var _a, _b, _c, _d, _e, _f;
    const method = (event === null || event === void 0 ? void 0 : event.httpMethod) || ((_b = (_a = event === null || event === void 0 ? void 0 : event.requestContext) === null || _a === void 0 ? void 0 : _a.http) === null || _b === void 0 ? void 0 : _b.method);
    // ========== GET ==========
    if (method === "GET") {
        const data = await client.send(new lib_dynamodb_1.ScanCommand({
            TableName: "tec-practicantes-todo",
        }));
        const items = (_d = (_c = data.Items) === null || _c === void 0 ? void 0 : _c.map((i) => {
            var _a;
            return ({
                id: i.id,
                titulo: i.titulo,
                completada: (_a = i.completada) !== null && _a !== void 0 ? _a : false,
            });
        })) !== null && _d !== void 0 ? _d : [];
        return {
            statusCode: 200,
            body: JSON.stringify(items),
        };
    }
    // ========== POST ==========
    if (method === "POST") {
        const body = JSON.parse(event.body || "{}");
        if (!body.titulo) {
            return {
                statusCode: 400,
                body: JSON.stringify({ error: "El campo 'titulo' es obligatorio" }),
            };
        }
        const id = (_e = body.id) !== null && _e !== void 0 ? _e : (0, uuid_1.v4)();
        await client.send(new lib_dynamodb_1.PutCommand({
            TableName: "tec-practicantes-todo",
            Item: {
                id,
                titulo: body.titulo,
                completada: (_f = body.completada) !== null && _f !== void 0 ? _f : false,
            },
        }));
        return {
            statusCode: 200,
            body: JSON.stringify({ mensaje: "Tarea guardada", id }),
        };
    }
    return {
        statusCode: 400,
        body: JSON.stringify({ error: "Método no soportado" }),
    };
};
exports.handler = handler;
