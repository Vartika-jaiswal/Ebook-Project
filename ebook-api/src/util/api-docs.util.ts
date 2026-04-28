const apiDocs = {
    openapi: "3.0.0",
    info: {
        title: 'E-Book Rest Api Docs',
        description: 'All the rest api documented here',
        version: '1.0.0',
        contact: {
            name: "Er Saurav",
            email: "er@gmail.com"
        }
    },
    servers: [
        {
            url: 'http://localhost:8080'
        },
        {
            url: 'https://api.ebook.com'
        }
    ],
    paths: {
        '/user': {
            post: {
                summary: 'Create new user',
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    fullname: {type: "string"},
                                    mobile: {type: "number"},
                                    email: {type: "string"}
                                },
                                required: ["fullname", "email", "mobile"]
                            }
                        }
                    }
                },
                responses: {
                    "200": {
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        _id: {type: "string"},
                                        fullname: {type: "string"},
                                        mobile: {type: "number"},
                                        email: {type: "string"},
                                        createdAt: {type: "string", format: 'date'},
                                        updatedAt: {type: "string", format: 'date'}
                                    }
                                }
                            }
                        }
                    },
                    "500": {
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        message: {type: "string"}
                                    }
                                }
                            }
                        }
                    }
                }
            },
            get: {
                summary: "Fetch all users",
                responses: {
                    "200": {
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: {
                                        type: "object",
                                        properties: {
                                            _id: {type: "string"},
                                            fullname: {type: "string"},
                                            mobile: {type: "number"},
                                            email: {type: "string"},
                                            createdAt: {type: "string", format: 'date'},
                                            updatedAt: {type: "string", format: 'date'}
                                        }
                                    }
                                }
                            }
                        }
                    },
                    "500": {
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        message: {type: "string"}
                                    }
                                }
                            }
                        }
                    }
                }
            }
        },
        "/user/{id}": {
            put: {
                summary: "Update user by id",
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: {type: "string"},
                        description: "Pass userid for updating document"
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    fullname: {type: "string"},
                                    email: {type: "string"},
                                    mobile: {type: "string"}
                                }
                            }
                        }
                    }
                },
                responses: {
                    "200": {
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        _id: {type: "string"},
                                        fullname: {type: "string"},
                                        email: {type: "string"},
                                        mobile: {type: "mobile"},
                                        createdAt: {type: "string", format: 'date'},
                                        updatedAt: {type: "string", format: 'date'}
                                    }
                                }
                            }
                        }
                    },
                    "500": {
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        message: {type: "string"}
                                    }
                                }
                            }
                        }
                    }
                }
            },
            delete: {
                summary: "Delete user by id",
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: {type: "string"},
                        description: "Pass userid for deleting document"
                    }
                ],
                responses: {
                    "200": {
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        _id: {type: "string"},
                                        fullname: {type: "string"},
                                        email: {type: "string"},
                                        mobile: {type: "mobile"},
                                        createdAt: {type: "string", format: 'date'},
                                        updatedAt: {type: "string", format: 'date'}
                                    }
                                }
                            }
                        }
                    },
                    "500": {
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        message: {type: "string"}
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}

export default apiDocs