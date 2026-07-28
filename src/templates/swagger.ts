export const swaggerDocumentTemplate = (): string => `export const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "Express MVC API Documentation",
    version: "1.0.0",
    description: "API documentation for the scaffolded Express MVC TypeScript application"
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Local development server"
    }
  ],
  paths: {
    "/health": {
      get: {
        summary: "Get server health status",
        responses: {
          "200": {
            description: "Server is healthy",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean", example: true },
                    data: {
                      type: "object",
                      properties: {
                        status: { type: "string", example: "OK" }
                      }
                    },
                    timestamp: { type: "string", example: "2026-07-28T12:00:00.000Z" }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/examples": {
      get: {
        summary: "Get all items",
        responses: {
          "200": {
            description: "Successfully retrieved items",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean", example: true },
                    data: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: { type: "string", example: "1" },
                          name: { type: "string", example: "Boilerplate name" },
                          description: { type: "string", example: "Boilerplate description" },
                          createdAt: { type: "string", example: "2026-07-28T12:00:00.000Z" }
                        }
                      }
                    },
                    timestamp: { type: "string", example: "2026-07-28T12:00:00.000Z" }
                  }
                }
              }
            }
          }
        }
      },
      post: {
        summary: "Create a new item",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name", "description"],
                properties: {
                  name: { type: "string", example: "New Item" },
                  description: { type: "string", example: "New Item Description" }
                }
              }
            }
          }
        },
        responses: {
          "201": {
            description: "Successfully created item",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean", example: true },
                    message: { type: "string", example: "Item created successfully" },
                    data: {
                      type: "object",
                      properties: {
                        id: { type: "string", example: "3" },
                        name: { type: "string", example: "New Item" },
                        description: { type: "string", example: "New Item Description" },
                        createdAt: { type: "string", example: "2026-07-28T12:00:00.000Z" }
                      }
                    },
                    timestamp: { type: "string", example: "2026-07-28T12:00:00.000Z" }
                  }
                }
              }
            }
          },
          "400": {
            description: "Invalid input"
          }
        }
      }
    },
    "/api/examples/{id}": {
      get: {
        summary: "Get item by ID",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" }
          }
        ],
        responses: {
          "200": {
            description: "Successfully retrieved item",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean", example: true },
                    data: {
                      type: "object",
                      properties: {
                        id: { type: "string", example: "1" },
                        name: { type: "string", example: "Boilerplate name" },
                        description: { type: "string", example: "Boilerplate description" },
                        createdAt: { type: "string", example: "2026-07-28T12:00:00.000Z" }
                      }
                    },
                    timestamp: { type: "string", example: "2026-07-28T12:00:00.000Z" }
                  }
                }
              }
            }
          },
          "404": {
            description: "Item not found"
          }
        }
      }
    }
  }
};
`;
