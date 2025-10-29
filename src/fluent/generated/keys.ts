import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: 'b8998f86425741359d51e5d3efee59a3'
                    }
                    'incident-manager-page': {
                        table: 'sys_ui_page'
                        id: '24c9dcdc16ae4727a0876d28986da358'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '61da3d5b665e41e18588ac26f0321f1c'
                    }
                    'x_hete_fitness_tra/main': {
                        table: 'sys_ux_lib_asset'
                        id: 'e9aa9ac75ae349788d1485c00943b0ef'
                    }
                    'x_hete_fitness_tra/main.js.map': {
                        table: 'sys_ux_lib_asset'
                        id: '1b5bee55a2f948cc8fbd46bdf155edfb'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '03fab3775f104ec7944aa7c4c3103ca9'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                            element: 'short_description'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '077edea4a4d64f2d95718e6c4a672810'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '082c5d0e8ac74ee8b484339502da127a'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                            element: 'priority'
                            value: '3'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0ab0ad22d6634acfa84fa7cd8eb2021c'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                            element: 'priority'
                            value: '1'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0b7c721ddf6e44bd83f5a4836b95a7ce'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                            element: 'status'
                            value: 'closed'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '16247edc85e644c1ae53cc9510b62e55'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                            element: 'short_description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '24ecdf336055404e8d190be139675b3c'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '2531ac5fec18415c94028dc8f2cf81b2'
                        key: {
                            category: 'x_hete_fitness_tra_incident'
                            prefix: 'INC'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '28edc678d92f4942badcdc41355ba0ab'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3f6965ea62c141e3adc6693f0e003019'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3fe46d3b3d5c4678a78d6eb7e393c2b2'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                            element: 'status'
                            value: 'in_progress'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '420e95c7ba6f43a2835cfc787c2bff77'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                            element: 'status'
                            value: 'resolved'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '425546ae6971448bbebc2087c0cd1341'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                            element: 'status'
                            value: 'new'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '4593312f34f44f8d8cb8a733642842af'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4771314b8c87460d8368f0d6b218cc2e'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5b083b627d0d4c60aaf2c09cdc76d7a0'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9ab24c177f3a46bbb19b0c34eae27427'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9c8ce550db034923b8e02201329eaa83'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                            element: 'resolved_at'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ab6201e1af984da7b3fb6be42b518d67'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                            element: 'priority'
                            value: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'acfb91a94ed144e09501783609628fab'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b0bcf4e18a774ab6bce2709b2bae4578'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                            element: 'priority'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b7ac76a7911449b4956bab935011593c'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                            element: 'priority'
                            value: '4'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c075a4d7155445cfb9abf26880259a7d'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                            element: 'status'
                            value: 'on_hold'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c847e400d60a423580b328b8763e4460'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                            element: 'resolved_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd3c41d2d743843fcab2d82abf7675e67'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                            element: 'opened_at'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ebea4256fc864c6c950323f0feeae757'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f092b48873754d1abee10a28d3a948b5'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                            element: 'opened_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f760f91318964c8fb59aa284fd7b0311'
                        key: {
                            name: 'x_hete_fitness_tra_incident'
                            element: 'priority'
                        }
                    },
                ]
            }
        }
    }
}
