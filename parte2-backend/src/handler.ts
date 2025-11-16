import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { ScanCommand, PutCommand, GetCommand } from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from "uuid";

const client = new DynamoDBClient({ region: "us-east-2" });

export const handler = async (event: any) => {
  const method = event?.httpMethod || event?.requestContext?.http?.method;

  // ========== GET ==========
  if (method === "GET") {
    const data = await client.send(
      new ScanCommand({
        TableName: "tec-practicantes-todo",
      })
    );

    const items =
      data.Items?.map((i: any) => ({
        id: i.id,
        titulo: i.titulo,
        completada: i.completada ?? false,
      })) ?? [];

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

    const id = body.id ?? uuidv4();

    await client.send(
      new PutCommand({
        TableName: "tec-practicantes-todo",
        Item: {
          id,
          titulo: body.titulo,
          completada: body.completada ?? false,
        },
      })
    );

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
