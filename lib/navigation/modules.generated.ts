// Generated from contracts/navigation.openapi.json. Do not edit.
export interface paths {
    "/v2/admin/navigation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getNavigationModules"];
        put: operations["replaceNavigationModules"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/admin/navigation/context": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getNavigationModulesContext"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v2/public/navigation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getPublicNavigationModules"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        NavigationModulesWrite: {
            /** @constant */
            schemaVersion: 2;
            items: {
                /** @enum {string} */
                pageKey: "galerist" | "news" | "artworks" | "exhibitions" | "publications" | "expertise" | "contact" | "masterpieces";
                visible: boolean;
            }[];
        };
        NavigationModulesConfiguration: {
            /** @constant */
            schemaVersion: 2;
            revision: string;
            masterpiecesRevision: string;
            items: {
                /** @enum {string} */
                pageKey: "galerist" | "news" | "artworks" | "exhibitions" | "publications" | "expertise" | "contact" | "masterpieces";
                visible: boolean;
            }[];
        };
        NavigationModulesContext: {
            /** @constant */
            schemaVersion: 2;
            editingEnabled: boolean;
            /** Format: uuid */
            releaseId: string;
            locale: string;
            pages: {
                /** @enum {string} */
                pageKey: "galerist" | "news" | "artworks" | "exhibitions" | "publications" | "expertise" | "contact" | "masterpieces";
                publicAvailable: boolean;
                name?: string;
                href?: string;
            }[];
        };
        NavigationModulesPublicProjection: {
            /** @constant */
            schemaVersion: 2;
            /** @constant */
            scope: "public";
            revision: string;
            /** Format: uuid */
            releaseId: string;
            locale: string;
            items: {
                /** @enum {string} */
                pageKey: "galerist" | "news" | "artworks" | "exhibitions" | "publications" | "expertise" | "contact" | "masterpieces";
                href: string;
                name?: string;
            }[];
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    getNavigationModules: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NavigationModulesConfiguration"];
                };
            };
        };
    };
    replaceNavigationModules: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NavigationModulesWrite"];
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NavigationModulesConfiguration"];
                };
            };
        };
    };
    getNavigationModulesContext: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NavigationModulesContext"];
                };
            };
        };
    };
    getPublicNavigationModules: {
        parameters: {
            query: {
                locale: string;
                expectedReleaseId: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NavigationModulesPublicProjection"];
                };
            };
        };
    };
}

export const navigationModuleSchemas={
  "NavigationModulesWrite": {
    "type": "object",
    "additionalProperties": false,
    "properties": {
      "schemaVersion": {
        "const": 2
      },
      "items": {
        "type": "array",
        "minItems": 8,
        "maxItems": 8,
        "items": {
          "type": "object",
          "additionalProperties": false,
          "properties": {
            "pageKey": {
              "type": "string",
              "enum": [
                "galerist",
                "news",
                "artworks",
                "exhibitions",
                "publications",
                "expertise",
                "contact",
                "masterpieces"
              ]
            },
            "visible": {
              "type": "boolean"
            }
          },
          "required": [
            "pageKey",
            "visible"
          ]
        },
        "uniqueItems": true
      }
    },
    "required": [
      "schemaVersion",
      "items"
    ]
  },
  "NavigationModulesConfiguration": {
    "type": "object",
    "additionalProperties": false,
    "properties": {
      "schemaVersion": {
        "const": 2
      },
      "revision": {
        "type": "string",
        "pattern": "^[1-9][0-9]{0,18}$"
      },
      "masterpiecesRevision": {
        "type": "string",
        "pattern": "^(?:0|[1-9][0-9]{0,18})$"
      },
      "items": {
        "type": "array",
        "minItems": 8,
        "maxItems": 8,
        "items": {
          "type": "object",
          "additionalProperties": false,
          "properties": {
            "pageKey": {
              "type": "string",
              "enum": [
                "galerist",
                "news",
                "artworks",
                "exhibitions",
                "publications",
                "expertise",
                "contact",
                "masterpieces"
              ]
            },
            "visible": {
              "type": "boolean"
            }
          },
          "required": [
            "pageKey",
            "visible"
          ]
        },
        "uniqueItems": true
      }
    },
    "required": [
      "schemaVersion",
      "revision",
      "masterpiecesRevision",
      "items"
    ]
  },
  "NavigationModulesContext": {
    "type": "object",
    "additionalProperties": false,
    "properties": {
      "schemaVersion": {
        "const": 2
      },
      "editingEnabled": {
        "type": "boolean"
      },
      "releaseId": {
        "type": "string",
        "format": "uuid"
      },
      "locale": {
        "type": "string",
        "pattern": "^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$",
        "maxLength": 35
      },
      "pages": {
        "type": "array",
        "minItems": 8,
        "maxItems": 8,
        "items": {
          "type": "object",
          "additionalProperties": false,
          "properties": {
            "pageKey": {
              "type": "string",
              "enum": [
                "galerist",
                "news",
                "artworks",
                "exhibitions",
                "publications",
                "expertise",
                "contact",
                "masterpieces"
              ]
            },
            "publicAvailable": {
              "type": "boolean"
            },
            "name": {
              "type": "string",
              "minLength": 1,
              "maxLength": 240
            },
            "href": {
              "type": "string",
              "minLength": 1,
              "maxLength": 2048
            }
          },
          "required": [
            "pageKey",
            "publicAvailable"
          ]
        }
      }
    },
    "required": [
      "schemaVersion",
      "editingEnabled",
      "releaseId",
      "locale",
      "pages"
    ]
  },
  "NavigationModulesPublicProjection": {
    "type": "object",
    "additionalProperties": false,
    "properties": {
      "schemaVersion": {
        "const": 2
      },
      "scope": {
        "const": "public"
      },
      "revision": {
        "type": "string",
        "pattern": "^[1-9][0-9]{0,18}$"
      },
      "releaseId": {
        "type": "string",
        "format": "uuid"
      },
      "locale": {
        "type": "string",
        "pattern": "^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$",
        "maxLength": 35
      },
      "items": {
        "type": "array",
        "maxItems": 8,
        "items": {
          "type": "object",
          "additionalProperties": false,
          "properties": {
            "pageKey": {
              "type": "string",
              "enum": [
                "galerist",
                "news",
                "artworks",
                "exhibitions",
                "publications",
                "expertise",
                "contact",
                "masterpieces"
              ]
            },
            "href": {
              "type": "string",
              "minLength": 1,
              "maxLength": 2048
            },
            "name": {
              "type": "string",
              "minLength": 1,
              "maxLength": 240
            }
          },
          "required": [
            "pageKey",
            "href"
          ]
        }
      }
    },
    "required": [
      "schemaVersion",
      "scope",
      "revision",
      "releaseId",
      "locale",
      "items"
    ]
  }
} as const;
