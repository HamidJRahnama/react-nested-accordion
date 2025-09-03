// mockNestedData.js

  const t = (key) => {
        const translations = {
            notAssessed: "Not Assessed",
            nonCompliant: "Non Compliant",
            partiallyCompliant: "Partially Compliant",
            compliant: "Compliant",
            notApplicable: "Not Applicable",
        };
        return translations[key] || key;
    };

export const mockData = {
  "ea8fc828-0b08-4fd3-a3dc-d524f83b1693": {
    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:3",
    "parent_urn": null,
    "ref_id": "3",
    "name": "Gouvernance",
    "implementation_groups": null,
    "ra_id": "f8f2480a-c423-406c-a415-08ce28d3f264",
    "status": "to_do",
    "result": "not_assessed",
    "is_scored": false,
    "score": null,
    "max_score": 100,
    "mapping_inference": {},
    "status_display": "To do",
    "status_i18n": "toDo",
    "result_i18n": "notAssessed",
    "node_content": "3 - Gouvernance",
    "style": "node",
    "assessable": false,
    "description": null,
    "children": {
      "c4415c77-42cc-4a0b-baaf-70bd5a1e76d5": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:3.1",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:3",
        "ref_id": "3.1",
        "name": "Engagement de la direction",
        "implementation_groups": null,
        "ra_id": "e66480a3-f1bc-4f67-825f-3a34615c0405",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "3.1 - Engagement de la direction",
        "style": "leaf",
        "assessable": false,
        "description": null,
        "children": {
          "9d955f53-08ea-47b2-a9f8-15f67b6c5467": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node4",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:3.1",
            "ref_id": null,
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "02af35a7-48d5-4241-9c18-5ff9cf224382",
            "status": "to_do",
            "result": "not_applicable",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notApplicable",
            "node_content": "La direction s'engage à assurer la protection des systèmes d'information critiques au regard de la sûreté de l'aviation civile, contre toute atteinte à la confidentialité, l'intégrité et la disponibilité de ces systèmes et des informations qu'ils contiennent et / ou traitent.",
            "style": "leaf",
            "assessable": true,
            "description": "La direction s'engage à assurer la protection des systèmes d'information critiques au regard de la sûreté de l'aviation civile, contre toute atteinte à la confidentialité, l'intégrité et la disponibilité de ces systèmes et des informations qu'ils contiennent et / ou traitent.",
            "children": {},
            "resultCounts": {
              "not_applicable": 1,
              "to_do": 1
            }
          },
          "5be0bbb8-e0e8-4de7-a731-a4c2c33c6ff1": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node5",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:3.1",
            "ref_id": null,
            "name": null,
            "implementation_groups": [
              "3",
              "4"
            ],
            "ra_id": "d342fa42-67c3-4429-9e98-dcb77b215367",
            "status": "to_do",
            "result": "non_compliant",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "nonCompliant",
            "node_content": "Pour ce faire, la direction s'engage à mettre en place un Système de Management de la Sécurité de l'Information (SMSI) visant à établir, mettre en œuvre, exploiter, surveiller, réexaminer, tenir à jour et améliorer le niveau de cybersécurité des systèmes d'information critiques au regard de la sûreté dont elle a la responsabilité.",
            "style": "leaf",
            "assessable": true,
            "description": "Pour ce faire, la direction s'engage à mettre en place un Système de Management de la Sécurité de l'Information (SMSI) visant à établir, mettre en œuvre, exploiter, surveiller, réexaminer, tenir à jour et améliorer le niveau de cybersécurité des systèmes d'information critiques au regard de la sûreté dont elle a la responsabilité.",
            "children": {},
            "resultCounts": {
              "non_compliant": 1,
              "to_do": 1
            }
          }
        },
        "resultCounts": {
          "not_applicable": 1,
          "to_do": 2,
          "non_compliant": 1
        }
      },
      "a0ea8ea1-0e2f-4eab-a2b0-84d0fdec7129": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:3.2",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:3",
        "ref_id": "3.2",
        "name": "Stratégie et objectifs",
        "implementation_groups": null,
        "ra_id": "06ad4430-a05c-4817-9058-b86bddc6b2ee",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "3.2 - Stratégie et objectifs",
        "style": "leaf",
        "assessable": false,
        "description": null,
        "children": {
          "ae507aa7-74bc-4dea-9297-fe264ecf07fc": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node7",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:3.2",
            "ref_id": null,
            "name": null,
            "implementation_groups": [
              "3",
              "4"
            ],
            "ra_id": "e649b5d0-83a2-46f3-813b-2d8c6cef20f6",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "De plus, la direction établit et approuve :",
            "style": "leaf",
            "assessable": false,
            "description": "De plus, la direction établit et approuve :",
            "children": {
              "54a246b7-1461-4c61-a915-e46d68b1c82e": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node8",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node7",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "3",
                  "4"
                ],
                "ra_id": "58fef218-2547-43ff-803f-e9985cf31ffe",
                "status": "to_do",
                "result": "partially_compliant",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "partiallyCompliant",
                "node_content": "une stratégie qui décrit son ambition globale en matière de cybersécurité ;",
                "style": "leaf",
                "assessable": true,
                "description": "une stratégie qui décrit son ambition globale en matière de cybersécurité ;",
                "children": {},
                "resultCounts": {
                  "partially_compliant": 1,
                  "to_do": 1
                }
              },
              "6575440f-3e7f-4d3a-8b61-490da7a17781": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node9",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node7",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "3",
                  "4"
                ],
                "ra_id": "87337393-10d4-4e96-8c7a-47426313ef04",
                "status": "to_do",
                "result": "non_compliant",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "nonCompliant",
                "node_content": "les objectifs pour y parvenir ;",
                "style": "leaf",
                "assessable": true,
                "description": "les objectifs pour y parvenir ;",
                "children": {},
                "resultCounts": {
                  "non_compliant": 1,
                  "to_do": 1
                }
              },
              "f8ee840d-b1e8-40f0-9b7e-5c5aed4f00e4": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node10",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node7",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "3",
                  "4"
                ],
                "ra_id": "9cbbfd62-d9b9-4368-b586-ba622795fc5f",
                "status": "to_do",
                "result": "compliant",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "compliant",
                "node_content": "les étapes et le plan d'actions pour atteindre ces objectifs.",
                "style": "leaf",
                "assessable": true,
                "description": "les étapes et le plan d'actions pour atteindre ces objectifs.",
                "children": {},
                "resultCounts": {
                  "compliant": 1,
                  "to_do": 1
                }
              }
            },
            "resultCounts": {
              "partially_compliant": 1,
              "to_do": 3,
              "non_compliant": 1,
              "compliant": 1
            }
          }
        },
        "resultCounts": {
          "partially_compliant": 1,
          "to_do": 3,
          "non_compliant": 1,
          "compliant": 1
        }
      },
      "5b05baf1-a442-447b-894a-8f6c21a00312": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:3.3",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:3",
        "ref_id": "3.3",
        "name": "Gestion des ressources, rôles et responsabilités de la sécurité des systèmes d'information",
        "implementation_groups": null,
        "ra_id": "82083cc4-315f-4f81-a54f-2b85cdf23158",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "3.3 - Gestion des ressources, rôles et responsabilités de la sécurité des systèmes d'information",
        "style": "leaf",
        "assessable": false,
        "description": null,
        "children": {
          "e9693eff-f64b-46a3-84f4-0c4c332369f6": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node12",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:3.3",
            "ref_id": null,
            "name": null,
            "implementation_groups": [
              "3",
              "4"
            ],
            "ra_id": "53c1e71e-d125-403d-9469-c46407b293b0",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "La direction s'assure que :",
            "style": "leaf",
            "assessable": false,
            "description": "La direction s'assure que :",
            "children": {
              "6614d514-bd2b-40b3-98b8-f81f8c39b925": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node13",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node12",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "3",
                  "4"
                ],
                "ra_id": "689b5733-a476-4621-bbe5-01710f37f0c2",
                "status": "to_do",
                "result": "not_applicable",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notApplicable",
                "node_content": "les ressources nécessaires pour assurer la gestion des risques liés à la sécurité des systèmes d'information sont disponibles ;",
                "style": "leaf",
                "assessable": true,
                "description": "les ressources nécessaires pour assurer la gestion des risques liés à la sécurité des systèmes d'information sont disponibles ;",
                "children": {},
                "resultCounts": {
                  "not_applicable": 1,
                  "to_do": 1
                }
              },
              "9b4f891f-ce0f-42f3-ba6a-4e132d82e59a": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node14",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node12",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "3",
                  "4"
                ],
                "ra_id": "a79ffb3a-bf64-477a-8415-f8b076e21da9",
                "status": "to_do",
                "result": "non_compliant",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "nonCompliant",
                "node_content": "les rôles et responsabilités concernés par la sécurité des systèmes d'information, à tous niveaux de l'organisation :\n-        du personnel interne ;\n-        du personnel externe (prestataires, fournisseurs, etc.).\nsont formalisés, attribués, approuvés, communiqués et connus au sein de l'organisation.",
                "style": "leaf",
                "assessable": true,
                "description": "les rôles et responsabilités concernés par la sécurité des systèmes d'information, à tous niveaux de l'organisation :\n-        du personnel interne ;\n-        du personnel externe (prestataires, fournisseurs, etc.).\nsont formalisés, attribués, approuvés, communiqués et connus au sein de l'organisation.",
                "children": {},
                "resultCounts": {
                  "non_compliant": 1,
                  "to_do": 1
                }
              }
            },
            "resultCounts": {
              "not_applicable": 1,
              "to_do": 2,
              "non_compliant": 1
            }
          }
        },
        "resultCounts": {
          "not_applicable": 1,
          "to_do": 2,
          "non_compliant": 1
        }
      },
      "f1b93c24-d867-48e5-ba46-47a1262deb4f": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:3.4",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:3",
        "ref_id": "3.4",
        "name": "Approbation",
        "implementation_groups": null,
        "ra_id": "d820c1e4-03d4-41a7-a165-171d36dbc489",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "3.4 - Approbation",
        "style": "leaf",
        "assessable": false,
        "description": null,
        "children": {
          "0b21401b-f469-4fff-9baf-0540a4372633": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node16",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:3.4",
            "ref_id": null,
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "b871117c-d146-464c-81b7-d5c448f9ea93",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "La direction approuve formellement :",
            "style": "leaf",
            "assessable": false,
            "description": "La direction approuve formellement :",
            "children": {
              "efb35993-ade3-441d-840a-372b6d67722f": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node17",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node16",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "1",
                  "2",
                  "3",
                  "4"
                ],
                "ra_id": "8380e9e5-81db-4772-b1ee-918aabe8c269",
                "status": "to_do",
                "result": "partially_compliant",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "partiallyCompliant",
                "node_content": "la liste des systèmes d'informations critiques à la sûreté de l'aviation civile identifiés ;  ",
                "style": "leaf",
                "assessable": true,
                "description": "la liste des systèmes d'informations critiques à la sûreté de l'aviation civile identifiés ;  ",
                "children": {},
                "resultCounts": {
                  "partially_compliant": 1,
                  "to_do": 1
                }
              },
              "9295556f-6152-4a0a-a1a6-f2636bbad37b": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node18",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node16",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "1",
                  "2",
                  "3",
                  "4"
                ],
                "ra_id": "75982096-e1e4-4ea4-aa3f-b1dc209b1dd4",
                "status": "to_do",
                "result": "compliant",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "compliant",
                "node_content": "le plan d'actions de mise en œuvre des mesures de sécurité des systèmes d'information ;",
                "style": "leaf",
                "assessable": true,
                "description": "le plan d'actions de mise en œuvre des mesures de sécurité des systèmes d'information ;",
                "children": {},
                "resultCounts": {
                  "compliant": 1,
                  "to_do": 1
                }
              },
              "2bb44c54-e479-4be4-a3cc-704b316e8981": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node19",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node16",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "1",
                  "2",
                  "3",
                  "4"
                ],
                "ra_id": "3811ed3f-ed3b-4118-b634-4d63f4b25a6e",
                "status": "to_do",
                "result": "non_compliant",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "nonCompliant",
                "node_content": "les politiques et procédures de sécurité des systèmes d'information. ",
                "style": "leaf",
                "assessable": true,
                "description": "les politiques et procédures de sécurité des systèmes d'information. ",
                "children": {},
                "resultCounts": {
                  "non_compliant": 1,
                  "to_do": 1
                }
              }
            },
            "resultCounts": {
              "partially_compliant": 1,
              "to_do": 3,
              "compliant": 1,
              "non_compliant": 1
            }
          },
          "c08d9c9d-680c-4396-9f85-28932e57c8fb": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node20",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:3.4",
            "ref_id": null,
            "name": null,
            "implementation_groups": [
              "2",
              "3",
              "4"
            ],
            "ra_id": "0c76b8da-a5c9-4a26-890c-047c96178a32",
            "status": "to_do",
            "result": "partially_compliant",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "partiallyCompliant",
            "node_content": "En outre, la direction approuve formellement le compte-rendu d'appréciation des risques.",
            "style": "leaf",
            "assessable": true,
            "description": "En outre, la direction approuve formellement le compte-rendu d'appréciation des risques.",
            "children": {},
            "resultCounts": {
              "partially_compliant": 1,
              "to_do": 1
            }
          },
          "ced6c331-6940-440f-8a79-23fa2d0a55b0": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node21",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:3.4",
            "ref_id": null,
            "name": null,
            "implementation_groups": [
              "3",
              "4"
            ],
            "ra_id": "d365cc03-64b1-4f8d-8522-9cc14b41e664",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "Enfin, la direction accepte formellement, à chaque révision de l'appréciation des risques, les risques résiduels pesant sur le périmètre du système de management de la sécurité de l'information sur la base :",
            "style": "leaf",
            "assessable": true,
            "description": "Enfin, la direction accepte formellement, à chaque révision de l'appréciation des risques, les risques résiduels pesant sur le périmètre du système de management de la sécurité de l'information sur la base :",
            "children": {
              "9f380a1e-9dcd-46e7-b94f-97817aea7505": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node22",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node21",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "3",
                  "4"
                ],
                "ra_id": "a3d68040-774b-4bd0-8b0b-f391e2bc8169",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "d'une appréciation des risques ;",
                "style": "leaf",
                "assessable": true,
                "description": "d'une appréciation des risques ;",
                "children": {},
                "resultCounts": {
                  "not_assessed": 1,
                  "to_do": 1
                }
              },
              "2eaa4691-76d6-4d10-aea3-62e4bb38e992": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node23",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node21",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "3",
                  "4"
                ],
                "ra_id": "206d882d-19eb-4e01-9cdb-020e45c6665d",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "du plan de traitement des risques.",
                "style": "leaf",
                "assessable": true,
                "description": "du plan de traitement des risques.",
                "children": {},
                "resultCounts": {
                  "not_assessed": 1,
                  "to_do": 1
                }
              }
            },
            "resultCounts": {
              "not_assessed": 3,
              "to_do": 3
            }
          }
        },
        "resultCounts": {
          "partially_compliant": 2,
          "to_do": 7,
          "compliant": 1,
          "non_compliant": 1,
          "not_assessed": 3
        }
      },
      "0b587fbe-360a-4413-a50e-442a2562f144": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:3.5",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:3",
        "ref_id": "3.5",
        "name": "Système de management de la sécurité de l'information",
        "implementation_groups": null,
        "ra_id": "f3f97149-12a3-4cca-ac98-cb3fea2d5154",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "3.5 - Système de management de la sécurité de l'information",
        "style": "leaf",
        "assessable": false,
        "description": null,
        "children": {
          "a58309c8-25c9-4390-836a-61aab5289c00": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node25",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:3.5",
            "ref_id": null,
            "name": null,
            "implementation_groups": [
              "3",
              "4"
            ],
            "ra_id": "7f4c2c12-0e14-4089-a9cb-6508bec73420",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "La direction :",
            "style": "leaf",
            "assessable": false,
            "description": "La direction :",
            "children": {
              "045749f6-1966-42de-b413-6289c8fcdb30": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node26",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node25",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "3",
                  "4"
                ],
                "ra_id": "df1f6905-0780-4cc0-bdb7-71ccc5527aef",
                "status": "to_do",
                "result": "not_applicable",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notApplicable",
                "node_content": "s'appuie sur et approuve formellement un système de management de la sécurité de l'information (SMSI) et les documents associés pour mettre en œuvre la stratégie et atteindre les objectifs ;",
                "style": "leaf",
                "assessable": true,
                "description": "s'appuie sur et approuve formellement un système de management de la sécurité de l'information (SMSI) et les documents associés pour mettre en œuvre la stratégie et atteindre les objectifs ;",
                "children": {},
                "resultCounts": {
                  "not_applicable": 1,
                  "to_do": 1
                }
              },
              "d1b56384-3a5b-4009-ac88-a0bf8dfd30af": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node27",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node25",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "3",
                  "4"
                ],
                "ra_id": "e0b7c93a-dfc2-4532-9641-bc728812a4b7",
                "status": "to_do",
                "result": "not_applicable",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notApplicable",
                "node_content": "s'engage à satisfaire aux exigences applicables en matière de sécurité des systèmes d'information ;",
                "style": "leaf",
                "assessable": true,
                "description": "s'engage à satisfaire aux exigences applicables en matière de sécurité des systèmes d'information ;",
                "children": {},
                "resultCounts": {
                  "not_applicable": 1,
                  "to_do": 1
                }
              },
              "1782ed63-ae53-4ebb-b41e-63e758410837": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node28",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node25",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "3",
                  "4"
                ],
                "ra_id": "5e39d2f2-8818-4dc2-827f-4b06ca37350f",
                "status": "to_do",
                "result": "non_compliant",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "nonCompliant",
                "node_content": "s'engage à œuvrer pour l'amélioration continue du SMSI ;",
                "style": "leaf",
                "assessable": true,
                "description": "s'engage à œuvrer pour l'amélioration continue du SMSI ;",
                "children": {},
                "resultCounts": {
                  "non_compliant": 1,
                  "to_do": 1
                }
              },
              "f994771a-f0d0-468c-a341-b593102185d8": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node29",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node25",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "3",
                  "4"
                ],
                "ra_id": "972a4b2a-2738-4db5-98fa-d969414cabdc",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "désigne qui a la responsabilité et l'autorité de s'assurer que le SMSI est conforme aux exigences du présent document et à la déclinaison qui en est faite pour l'entreprise ;",
                "style": "leaf",
                "assessable": true,
                "description": "désigne qui a la responsabilité et l'autorité de s'assurer que le SMSI est conforme aux exigences du présent document et à la déclinaison qui en est faite pour l'entreprise ;",
                "children": {},
                "resultCounts": {
                  "not_assessed": 1,
                  "to_do": 1
                }
              },
              "93b2eaae-5e8c-4b16-8533-2a61c314cf7b": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node30",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node25",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "3",
                  "4"
                ],
                "ra_id": "2ea2ce14-06ae-4e91-bec6-88fb352f150e",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "s'assure que la personne désignée ci-dessus dispose des moyens, des ressources nécessaires et du statut adapté à la réalisation de cette mission. ",
                "style": "leaf",
                "assessable": true,
                "description": "s'assure que la personne désignée ci-dessus dispose des moyens, des ressources nécessaires et du statut adapté à la réalisation de cette mission. ",
                "children": {},
                "resultCounts": {
                  "not_assessed": 1,
                  "to_do": 1
                }
              }
            },
            "resultCounts": {
              "not_applicable": 2,
              "to_do": 5,
              "non_compliant": 1,
              "not_assessed": 2
            }
          },
          "bbe4ab9e-8609-48aa-aea2-1bb65c1b0220": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node31",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:3.5",
            "ref_id": null,
            "name": null,
            "implementation_groups": [
              "3",
              "4"
            ],
            "ra_id": "f9033155-46fd-4fab-bbed-734c2463292d",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "La direction s'engage à participer aux revues de direction afin de s'assurer que le SMSI est toujours approprié, adapté et efficace.",
            "style": "leaf",
            "assessable": true,
            "description": "La direction s'engage à participer aux revues de direction afin de s'assurer que le SMSI est toujours approprié, adapté et efficace.",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "88cc5073-5f46-42a6-bffa-ff0d8387b25f": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node32",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:3.5",
            "ref_id": null,
            "name": null,
            "implementation_groups": [
              "3",
              "4"
            ],
            "ra_id": "6a155272-c497-44e3-8f27-20e2be255ce9",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "Lors de ces revues, la direction prend des décisions relatives :",
            "style": "leaf",
            "assessable": false,
            "description": "Lors de ces revues, la direction prend des décisions relatives :",
            "children": {
              "485918c3-fcaf-4fce-898f-9701cf1d7631": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node33",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node32",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "3",
                  "4"
                ],
                "ra_id": "7d8e6570-b1be-45a1-b598-b266d1efd422",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "aux opportunités d'amélioration continue et ;",
                "style": "leaf",
                "assessable": true,
                "description": "aux opportunités d'amélioration continue et ;",
                "children": {},
                "resultCounts": {
                  "not_assessed": 1,
                  "to_do": 1
                }
              },
              "5b5f4bb5-eee2-4e26-845e-5c3658091126": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node34",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node32",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "3",
                  "4"
                ],
                "ra_id": "1cbf47f6-a169-40a6-a078-7141e7aad2c7",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "à d'éventuels changements à apporter au SMSI.",
                "style": "leaf",
                "assessable": true,
                "description": "à d'éventuels changements à apporter au SMSI.",
                "children": {},
                "resultCounts": {
                  "not_assessed": 1,
                  "to_do": 1
                }
              }
            },
            "resultCounts": {
              "not_assessed": 2,
              "to_do": 2
            }
          }
        },
        "resultCounts": {
          "not_applicable": 2,
          "to_do": 8,
          "non_compliant": 1,
          "not_assessed": 5
        }
      },
      "48a9bd9f-df36-4d63-8299-b893f3d3b30f": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:3.6",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:3",
        "ref_id": "3.6",
        "name": "Cohérence de la stratégie, des objectifs et du SMSI",
        "implementation_groups": null,
        "ra_id": "c17d4770-5011-41e1-adba-4d8f25610b7a",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "3.6 - Cohérence de la stratégie, des objectifs et du SMSI",
        "style": "leaf",
        "assessable": false,
        "description": null,
        "children": {
          "0fbd931a-f5c3-42f1-967f-e65ed66b47d4": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node36",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:3.6",
            "ref_id": null,
            "name": null,
            "implementation_groups": [
              "3",
              "4"
            ],
            "ra_id": "fa58fb38-16c7-4a5e-9e1b-418c6e5de4d8",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "La direction s'assure de la cohérence et de l'intégration ou de l'articulation de la stratégie, des objectifs SSI et du SMSI avec :  ",
            "style": "leaf",
            "assessable": false,
            "description": "La direction s'assure de la cohérence et de l'intégration ou de l'articulation de la stratégie, des objectifs SSI et du SMSI avec :  ",
            "children": {
              "7ff929d7-7b6b-48f3-a536-5153a44535e9": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node37",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node36",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "3",
                  "4"
                ],
                "ra_id": "f090a7e3-bd00-4308-8958-41e9b1144423",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "la stratégie, les objectifs et les risques globaux de l'organisation ;",
                "style": "leaf",
                "assessable": true,
                "description": "la stratégie, les objectifs et les risques globaux de l'organisation ;",
                "children": {},
                "resultCounts": {
                  "not_assessed": 1,
                  "to_do": 1
                }
              },
              "5f4ea9df-2aae-4a64-920f-78a14baef0b3": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node38",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node36",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "3",
                  "4"
                ],
                "ra_id": "c2d6f68f-cc53-4efe-bfed-f8c2fe2f7e76",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "le(s) système(s) de management existant(s) de l'organisation.",
                "style": "leaf",
                "assessable": true,
                "description": "le(s) système(s) de management existant(s) de l'organisation.",
                "children": {},
                "resultCounts": {
                  "not_assessed": 1,
                  "to_do": 1
                }
              }
            },
            "resultCounts": {
              "not_assessed": 2,
              "to_do": 2
            }
          }
        },
        "resultCounts": {
          "not_assessed": 2,
          "to_do": 2
        }
      }
    },
    "resultCounts": {
      "not_applicable": 4,
      "to_do": 24,
      "non_compliant": 5,
      "partially_compliant": 3,
      "compliant": 2,
      "not_assessed": 10
    }
  },
  "47bf594a-ce8f-4e35-9fb3-fcf164037a71": {
    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4",
    "parent_urn": null,
    "ref_id": "4",
    "name": "Gestion de la sécurité des systèmes d’information",
    "implementation_groups": null,
    "ra_id": "5bf6d074-c6ad-4a29-a41a-f4b5cdaaa7c3",
    "status": "to_do",
    "result": "not_assessed",
    "is_scored": false,
    "score": null,
    "max_score": 100,
    "mapping_inference": {},
    "status_display": "To do",
    "status_i18n": "toDo",
    "result_i18n": "notAssessed",
    "node_content": "4 - Gestion de la sécurité des systèmes d’information",
    "style": "node",
    "assessable": false,
    "description": null,
    "children": {
      "eb0c648f-bb65-4c9e-b42c-88dce0bdc937": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4",
        "ref_id": "4.1",
        "name": "Organisation de la sécurité des systèmes d’information",
        "implementation_groups": null,
        "ra_id": "adbe2635-5717-4072-9c3b-0224fb22b776",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "4.1 - Organisation de la sécurité des systèmes d’information",
        "style": "leaf",
        "assessable": false,
        "description": null,
        "children": {
          "cbf1a32e-a7f5-47ce-ad36-1e6ddb30ba6a": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1.1",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1",
            "ref_id": "4.1.1",
            "name": "Missions et enjeux",
            "implementation_groups": null,
            "ra_id": "5e32c52d-ae8b-481b-9b9c-b81bb5179767",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "4.1.1 - Missions et enjeux",
            "style": "leaf",
            "assessable": false,
            "description": null,
            "children": {
              "ff3a609a-2cf6-4347-bb37-efe6bf5f7d1e": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node42",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1.1",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "1",
                  "2",
                  "3",
                  "4"
                ],
                "ra_id": "f3be59e6-292f-486d-9b5c-6f6b01254be0",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "L’opérateur identifie les missions critiques au regard de la sûreté de l’aviation civile.",
                "style": "leaf",
                "assessable": true,
                "description": "L’opérateur identifie les missions critiques au regard de la sûreté de l’aviation civile.",
                "children": {},
                "resultCounts": {
                  "not_assessed": 1,
                  "to_do": 1
                }
              }
            },
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "4347b4a9-d504-4867-a88d-daddf9a3ff23": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1.2",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1",
            "ref_id": "4.1.2",
            "name": "Besoins et attentes prestataires et fournisseurs",
            "implementation_groups": null,
            "ra_id": "9aff7fea-29e8-4e26-a9c9-f8ee3a621941",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "4.1.2 - Besoins et attentes prestataires et fournisseurs",
            "style": "leaf",
            "assessable": false,
            "description": null,
            "children": {
              "cc30fcf1-20af-4836-a17a-7225967274cc": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node44",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1.2",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "1",
                  "2",
                  "3",
                  "4"
                ],
                "ra_id": "71a6e01d-2ab9-4b7b-a5bc-ad76910bec66",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "L’opérateur identifie :",
                "style": "leaf",
                "assessable": false,
                "description": "L’opérateur identifie :",
                "children": {
                  "65ee9f78-c5bc-4fe2-9b60-b04eeb9c7a2a": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node45",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node44",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "1",
                      "2",
                      "3",
                      "4"
                    ],
                    "ra_id": "cd697eb2-31ae-4965-b81e-0025e6dfe330",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "les prestataires de services et fournisseurs d’équipements auxquels il fait appel dans le cadre de la mise en œuvre des missions critiques au regard de la sûreté de l’aviation civile, et ;",
                    "style": "leaf",
                    "assessable": true,
                    "description": "les prestataires de services et fournisseurs d’équipements auxquels il fait appel dans le cadre de la mise en œuvre des missions critiques au regard de la sûreté de l’aviation civile, et ;",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  },
                  "8dd9d113-8975-4d78-bd4b-f2ba19e997a1": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node46",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node44",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "1",
                      "2",
                      "3",
                      "4"
                    ],
                    "ra_id": "4e907a8a-d604-4807-9adc-2960259e96a3",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "les exigences relatives à la sécurité des systèmes d’information à leur faire appliquer. Elles sont d’ordre :",
                    "style": "leaf",
                    "assessable": true,
                    "description": "les exigences relatives à la sécurité des systèmes d’information à leur faire appliquer. Elles sont d’ordre :",
                    "children": {
                      "b57fdbfc-dae2-417f-a909-8555180b16bc": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node47",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node46",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "1",
                          "2",
                          "3",
                          "4"
                        ],
                        "ra_id": "b63cf57b-18b2-4b65-b016-29e3fa4ce91e",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "règlementaire, notamment celles en matière de contrôle d’antécédents, de sensibilisation et de formation ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "règlementaire, notamment celles en matière de contrôle d’antécédents, de sensibilisation et de formation ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "9430308d-b37e-4435-ac1a-9e7faba58c3b": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node48",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node46",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "1",
                          "2",
                          "3",
                          "4"
                        ],
                        "ra_id": "ef436587-2386-4791-a654-5e562c9afbbb",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "contractuel et garantissent que les prestataires et fournisseurs appliquent les mesures de cybersécurité définies et mises en œuvre par l’opérateur.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "contractuel et garantissent que les prestataires et fournisseurs appliquent les mesures de cybersécurité définies et mises en œuvre par l’opérateur.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 3,
                      "to_do": 3
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 4,
                  "to_do": 4
                }
              }
            },
            "resultCounts": {
              "not_assessed": 4,
              "to_do": 4
            }
          },
          "57b92ca0-7186-4a4b-ae69-8e337438c874": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1.3",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1",
            "ref_id": "4.1.3",
            "name": "Politiques et procédures",
            "implementation_groups": null,
            "ra_id": "bad4aefb-749e-43a9-9851-c54001e07cb6",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "4.1.3 - Politiques et procédures",
            "style": "leaf",
            "assessable": false,
            "description": null,
            "children": {
              "b64bb978-ad53-4fc6-a72b-1d9e1f9fa189": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node50",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1.3",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "1",
                  "2",
                  "3",
                  "4"
                ],
                "ra_id": "d67c70d2-4274-4698-84d6-bfcde13ff841",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "L’opérateur :",
                "style": "leaf",
                "assessable": false,
                "description": "L’opérateur :",
                "children": {
                  "a194b7d2-b8cd-4446-b756-8b95bea2a973": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node51",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node50",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "1",
                      "2",
                      "3",
                      "4"
                    ],
                    "ra_id": "2d22dbb9-d82e-4fd7-97ee-5f2b78e7af97",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "définit les politiques et procédures pour la mise en œuvre des mesures de sécurité des systèmes d’information, notamment celles de niveau standard précisées en Annexe 1 ;",
                    "style": "leaf",
                    "assessable": true,
                    "description": "définit les politiques et procédures pour la mise en œuvre des mesures de sécurité des systèmes d’information, notamment celles de niveau standard précisées en Annexe 1 ;",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  },
                  "f5fa449f-a395-4374-b212-adbf35acee2d": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node52",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node50",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "1",
                      "2",
                      "3",
                      "4"
                    ],
                    "ra_id": "298bdfbd-a00e-40b0-9f26-a5fdc319a178",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "s’assure que ces documents sont approuvés par la direction, diffusés et communiqués aux personnels ainsi qu’aux prestataires et fournisseurs le cas échéant.",
                    "style": "leaf",
                    "assessable": true,
                    "description": "s’assure que ces documents sont approuvés par la direction, diffusés et communiqués aux personnels ainsi qu’aux prestataires et fournisseurs le cas échéant.",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 2,
                  "to_do": 2
                }
              },
              "b5105fea-347c-4283-ba01-4a82b751e8d0": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node53",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1.3",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "3",
                  "4"
                ],
                "ra_id": "afe6995c-b731-49b1-8bc1-2303af430f06",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "Puis, l’opérateur définit les politiques et procédures pour la mise en œuvre des mesures de sécurité des systèmes d’information, notamment celles de niveau renforcé.",
                "style": "leaf",
                "assessable": true,
                "description": "Puis, l’opérateur définit les politiques et procédures pour la mise en œuvre des mesures de sécurité des systèmes d’information, notamment celles de niveau renforcé.",
                "children": {},
                "resultCounts": {
                  "not_assessed": 1,
                  "to_do": 1
                }
              }
            },
            "resultCounts": {
              "not_assessed": 3,
              "to_do": 3
            }
          },
          "bec696a4-908a-45ea-8d57-87ceb6e75456": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1.4",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1",
            "ref_id": "4.1.4",
            "name": "Personnels et compétences",
            "implementation_groups": null,
            "ra_id": "7ec5ff56-74eb-4d9a-b2cf-3fba66131e48",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "4.1.4 - Personnels et compétences",
            "style": "leaf",
            "assessable": false,
            "description": null,
            "children": {
              "c1a1bc5d-c44b-4519-bf46-2358531409bb": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1.4.1",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1.4",
                "ref_id": "4.1.4.1",
                "name": "Identification des personnes",
                "implementation_groups": null,
                "ra_id": "d30637b1-c99d-4b45-ac26-1daac471adac",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "4.1.4.1 - Identification des personnes",
                "style": "leaf",
                "assessable": false,
                "description": null,
                "children": {
                  "c8cef129-206a-4e47-9f93-3217640d690c": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node56",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1.4.1",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "1",
                      "2",
                      "3",
                      "4"
                    ],
                    "ra_id": "eb23c3ce-6190-4746-888a-e322fa282c59",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "L’opérateur identifie ou fait identifier par les parties intéressées concernées :",
                    "style": "leaf",
                    "assessable": false,
                    "description": "L’opérateur identifie ou fait identifier par les parties intéressées concernées :",
                    "children": {
                      "6e672918-81ef-4bb8-a6e8-478d7d095df1": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node57",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node56",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "1",
                          "2",
                          "3",
                          "4"
                        ],
                        "ra_id": "2308d5cd-31fb-4351-a78e-1b8045fa9b16",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "les équipes managériales, à savoir les personnes organisant et pilotant la sécurité des systèmes d’information critiques à la sûreté ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "les équipes managériales, à savoir les personnes organisant et pilotant la sécurité des systèmes d’information critiques à la sûreté ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "fcf164e6-9267-4131-a9b1-085bf0581338": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node58",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node56",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "1",
                          "2",
                          "3",
                          "4"
                        ],
                        "ra_id": "44c9d5be-d38a-478d-86c1-730a3f732f2f",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "les équipes opérationnelles, à savoir les personnes définissant, planifiant et mettant en œuvre les mesures de sécurité sur les systèmes d’information critiques à la sûreté ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "les équipes opérationnelles, à savoir les personnes définissant, planifiant et mettant en œuvre les mesures de sécurité sur les systèmes d’information critiques à la sûreté ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "f6a6b5a2-b194-4982-8a59-848a4678fdf9": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node59",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node56",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "1",
                          "2",
                          "3",
                          "4"
                        ],
                        "ra_id": "e8cac67c-95b1-4c9d-822a-4e89e164dd86",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "les utilisateurs des systèmes d’information critiques à la sûreté :",
                        "style": "leaf",
                        "assessable": false,
                        "description": "les utilisateurs des systèmes d’information critiques à la sûreté :",
                        "children": {
                          "58b7de79-2377-47a3-a877-d488fd19e4e9": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node60",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node59",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "1",
                              "2",
                              "3",
                              "4"
                            ],
                            "ra_id": "aff0158f-4e09-49f8-983d-a7f0c247525a",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "disposant de droits d’administrateur ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "disposant de droits d’administrateur ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "2af4a797-81c1-4cde-aeac-6009a3d7b0f8": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node61",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node59",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "1",
                              "2",
                              "3",
                              "4"
                            ],
                            "ra_id": "de971b87-41e4-48fa-bc4f-da61a2ecb434",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "ne disposant pas de droits d’administrateur.",
                            "style": "leaf",
                            "assessable": true,
                            "description": "ne disposant pas de droits d’administrateur.",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          }
                        },
                        "resultCounts": {
                          "not_assessed": 2,
                          "to_do": 2
                        }
                      },
                      "0fa9a0cc-72b6-47b6-a1b8-b0bc00e79ad3": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node62",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node56",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "1",
                          "2",
                          "3",
                          "4"
                        ],
                        "ra_id": "f253c29f-6a07-4a61-b5bd-646ea0c4190c",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "les acteurs de la sûreté, à savoir les personnes :",
                        "style": "leaf",
                        "assessable": false,
                        "description": "les acteurs de la sûreté, à savoir les personnes :",
                        "children": {
                          "84532256-83bb-4b5d-9dfd-106ecab101d2": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node63",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node62",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "1",
                              "2",
                              "3",
                              "4"
                            ],
                            "ra_id": "8e870d04-8cd8-4713-85f0-bafc5d0a55cb",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "organisant la mise en œuvre des mesures de sûreté ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "organisant la mise en œuvre des mesures de sûreté ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "50ed2da3-7dd9-4bd0-b67e-d3cf91bcbf60": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node64",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node62",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "1",
                              "2",
                              "3",
                              "4"
                            ],
                            "ra_id": "b19bbbb0-9459-4b97-8aa1-02b46a90656f",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "mettant en œuvre les mesures de sûreté.",
                            "style": "leaf",
                            "assessable": true,
                            "description": "mettant en œuvre les mesures de sûreté.",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          }
                        },
                        "resultCounts": {
                          "not_assessed": 2,
                          "to_do": 2
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 6,
                      "to_do": 6
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 6,
                  "to_do": 6
                }
              },
              "a9760dae-5497-4b04-8129-f2a052048539": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1.4.2",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1.4",
                "ref_id": "4.1.4.2",
                "name": "Vérification des antécédents",
                "implementation_groups": null,
                "ra_id": "d8b6ed25-79ad-49df-bf0a-2b400a958fe1",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "4.1.4.2 - Vérification des antécédents",
                "style": "leaf",
                "assessable": false,
                "description": null,
                "children": {
                  "af2bcfbe-e40f-4cd5-9e33-93cc88fbab70": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node66",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1.4.2",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "1",
                      "2",
                      "3",
                      "4"
                    ],
                    "ra_id": "49a13237-d26c-4c5a-b459-c8a822a33806",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "L’opérateur applique ou fait appliquer par les parties intéressées, une vérification renforcée des antécédents des personnes identifiées au § 4.1.4.1.",
                    "style": "leaf",
                    "assessable": true,
                    "description": "L’opérateur applique ou fait appliquer par les parties intéressées, une vérification renforcée des antécédents des personnes identifiées au § 4.1.4.1.",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  },
                  "633c9498-e547-4d43-87a3-d3df0127edc6": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node67",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1.4.2",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "1",
                      "2",
                      "3",
                      "4"
                    ],
                    "ra_id": "e5a22ce0-8f59-47f8-8b12-4513abe6d509",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "Ainsi, l’opérateur",
                    "style": "leaf",
                    "assessable": false,
                    "description": "Ainsi, l’opérateur",
                    "children": {},
                    "resultCounts": {}
                  },
                  "8cef22e6-aa0a-44ca-b622-3caf5b8f2d7f": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node68",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1.4.2",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "1",
                      "2",
                      "3",
                      "4"
                    ],
                    "ra_id": "60e09d93-1517-4537-bec7-f161cc101a8a",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "s’assure que ces personnes disposent d’une habilitation préfectorale prévue par l’article L6342-3 du code des transports [16], à savoir :\n- qu’ils disposent d’un titre d’accès en zone de sûreté à accès réglementé valide dont la délivrance nécessite la détention de l’habilitation préfectorale susmentionnée, ou bien ;\n- qu’ils disposent d’une habilitation sans badge.",
                    "style": "leaf",
                    "assessable": true,
                    "description": "s’assure que ces personnes disposent d’une habilitation préfectorale prévue par l’article L6342-3 du code des transports [16], à savoir :\n- qu’ils disposent d’un titre d’accès en zone de sûreté à accès réglementé valide dont la délivrance nécessite la détention de l’habilitation préfectorale susmentionnée, ou bien ;\n- qu’ils disposent d’une habilitation sans badge.",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  },
                  "f5d916ea-33c6-4a95-8efa-509102912e27": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node69",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1.4.2",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "1",
                      "2",
                      "3",
                      "4"
                    ],
                    "ra_id": "3a5c896e-4dae-470f-92c4-c897c631832a",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "prend en considération les emplois, études et interruptions éventuelles de ces personnes dans les États où elles ont résidé au cours des 5 dernières années ;",
                    "style": "leaf",
                    "assessable": true,
                    "description": "prend en considération les emplois, études et interruptions éventuelles de ces personnes dans les États où elles ont résidé au cours des 5 dernières années ;",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  },
                  "c9b751ce-df7a-486c-90fc-6e67ba6d9244": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node70",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1.4.2",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "1",
                      "2",
                      "3",
                      "4"
                    ],
                    "ra_id": "7bbe205e-359f-4451-bfcb-2f1b68e3dab7",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "conserve des informations documentées appropriées comme preuves.",
                    "style": "leaf",
                    "assessable": true,
                    "description": "conserve des informations documentées appropriées comme preuves.",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 4,
                  "to_do": 4
                }
              },
              "e4a4d3f5-2434-4a6f-8ca3-99a35ba31a3d": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1.4.3",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1.4",
                "ref_id": "4.1.4.3",
                "name": "Sensibilisation et formation",
                "implementation_groups": null,
                "ra_id": "9922ff22-1017-4cb7-88b7-67badc57d162",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "4.1.4.3 - Sensibilisation et formation",
                "style": "leaf",
                "assessable": false,
                "description": null,
                "children": {
                  "23cc47cd-50f8-4561-8dd1-29dffec2d3df": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node72",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.1.4.3",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "1",
                      "2",
                      "3",
                      "4"
                    ],
                    "ra_id": "a4ee4651-d3e2-4d6e-8d2c-0540c2147d37",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "L’opérateur :",
                    "style": "leaf",
                    "assessable": false,
                    "description": "L’opérateur :",
                    "children": {
                      "c9f52363-5f9c-46ed-8dd9-a2e813dd90a8": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node73",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node72",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "1",
                          "2",
                          "3",
                          "4"
                        ],
                        "ra_id": "d155320b-d28c-4812-9299-fb381d46c8c8",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "s’assure que :",
                        "style": "leaf",
                        "assessable": false,
                        "description": "s’assure que :",
                        "children": {
                          "5e656fdc-13d3-478e-b76d-e398cb6b6eda": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node74",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node73",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "1",
                              "2",
                              "3",
                              "4"
                            ],
                            "ra_id": "9e319d4c-906e-4c80-aa3e-09065740182b",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "toutes les personnes identifiées précédemment sont sensibilisées à la cybersécurité",
                            "style": "leaf",
                            "assessable": true,
                            "description": "toutes les personnes identifiées précédemment sont sensibilisées à la cybersécurité",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "8154edc4-490f-4c58-ab51-70bdd17c4243": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node75",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node73",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "1",
                              "2",
                              "3",
                              "4"
                            ],
                            "ra_id": "0add6dfd-eb40-4103-b790-0854c262a707",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "les équipes managériales sont formées à la gestion de la sécurité des systèmes d’information en cohérence avec les tâches qui leur sont confiées",
                            "style": "leaf",
                            "assessable": true,
                            "description": "les équipes managériales sont formées à la gestion de la sécurité des systèmes d’information en cohérence avec les tâches qui leur sont confiées",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "93146f63-a813-468e-975e-0709bf4970c2": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node76",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node73",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "1",
                              "2",
                              "3",
                              "4"
                            ],
                            "ra_id": "cc9275df-e908-4ed0-9452-8f63c4f2904a",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "les équipes opérationnelles sont formées à la mise en œuvre des mesures de sécurité à l’état de l’art, en cohérence avec les tâches qui leur sont confiées",
                            "style": "leaf",
                            "assessable": true,
                            "description": "les équipes opérationnelles sont formées à la mise en œuvre des mesures de sécurité à l’état de l’art, en cohérence avec les tâches qui leur sont confiées",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          }
                        },
                        "resultCounts": {
                          "not_assessed": 3,
                          "to_do": 3
                        }
                      },
                      "8370ce48-e75d-4de2-b6aa-faca9bf448ab": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node77",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node72",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "1",
                          "2",
                          "3",
                          "4"
                        ],
                        "ra_id": "8e9b46ae-f318-4234-a642-1c4cab44bfa1",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "conserve des informations documentées appropriées comme preuves.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "conserve des informations documentées appropriées comme preuves.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 4,
                      "to_do": 4
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 4,
                  "to_do": 4
                }
              }
            },
            "resultCounts": {
              "not_assessed": 14,
              "to_do": 14
            }
          }
        },
        "resultCounts": {
          "not_assessed": 22,
          "to_do": 22
        }
      },
      "7ef6ce26-74f2-4a32-8c9b-c0e7cb588db6": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4",
        "ref_id": "4.2",
        "name": "Gestions des risques ",
        "implementation_groups": null,
        "ra_id": "4b4662cb-af22-465f-9d46-c43398f59dfa",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "4.2 - Gestions des risques ",
        "style": "leaf",
        "assessable": false,
        "description": null,
        "children": {
          "b86c4630-068b-4d58-a172-02c378d116a8": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.1",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2",
            "ref_id": "4.2.1",
            "name": "Méthodologie de gestion des risques",
            "implementation_groups": null,
            "ra_id": "c82dab71-20d8-49c0-9f26-f451740aee99",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "4.2.1 - Méthodologie de gestion des risques",
            "style": "leaf",
            "assessable": false,
            "description": null,
            "children": {
              "df89da75-c343-43d0-8b54-d5c50debc7f0": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node80",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.1",
                "ref_id": null,
                "name": null,
                "implementation_groups": null,
                "ra_id": "b09e5e62-f275-431d-8bd8-67037f5bfc3e",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "Dans le cadre de la gestion des risques, l’opérateur réalise une appréciation des risques, sur laquelle il s’appuie pour définir le traitement des risques approprié.",
                "style": "leaf",
                "assessable": false,
                "description": "Dans le cadre de la gestion des risques, l’opérateur réalise une appréciation des risques, sur laquelle il s’appuie pour définir le traitement des risques approprié.",
                "children": {},
                "resultCounts": {}
              },
              "83545913-4cdc-49b3-8955-7a7bb9b13daf": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node81",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.1",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "1",
                  "2",
                  "3",
                  "4"
                ],
                "ra_id": "8e57d061-ee16-4e40-aa1e-4c369fb1e0cb",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "L’opérateur gère les risques en s’appuyant sur une des normes ou des méthodes suivantes :\n- ISO/CEI 27005 [20],Norme relative à la Gestion des risques liés à la sécurité de l’information ;\n- EBIOS Risk Manager [21] méthode d'appréciation et de traitement des risques numériques publiée par l’ANSSI ;\n- toute autre méthode conforme à la norme ISO/CEI 31000, norme relative à la gestion des risques.",
                "style": "leaf",
                "assessable": true,
                "description": "L’opérateur gère les risques en s’appuyant sur une des normes ou des méthodes suivantes :\n- ISO/CEI 27005 [20],Norme relative à la Gestion des risques liés à la sécurité de l’information ;\n- EBIOS Risk Manager [21] méthode d'appréciation et de traitement des risques numériques publiée par l’ANSSI ;\n- toute autre méthode conforme à la norme ISO/CEI 31000, norme relative à la gestion des risques.",
                "children": {},
                "resultCounts": {
                  "not_assessed": 1,
                  "to_do": 1
                }
              }
            },
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "84d89363-4a41-4649-8e11-7133ef67dbe4": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.2",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2",
            "ref_id": "4.2.2",
            "name": "Appréciation des risques",
            "implementation_groups": null,
            "ra_id": "d08e3d20-f8ba-466d-bff2-3923e83aa2e2",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "4.2.2 - Appréciation des risques",
            "style": "leaf",
            "assessable": false,
            "description": null,
            "children": {
              "bf7e7fc5-f817-4abf-b2cc-0413c9f0a99e": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.2.1",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.2",
                "ref_id": "4.2.2.1",
                "name": "Activités d’appréciation des risques",
                "implementation_groups": null,
                "ra_id": "b9c27400-e825-4fcd-af69-7e72bcdc4b39",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "4.2.2.1 - Activités d’appréciation des risques",
                "style": "leaf",
                "assessable": false,
                "description": null,
                "children": {
                  "43e7bed7-849e-41a2-b9ba-3ecb479a0698": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node84",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.2.1",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "1",
                      "2",
                      "3",
                      "4"
                    ],
                    "ra_id": "6f58861d-95dc-4a82-be1e-9d9cbbf849a0",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "Sur la base des missions établies précédemment, l’opérateur :",
                    "style": "leaf",
                    "assessable": false,
                    "description": "Sur la base des missions établies précédemment, l’opérateur :",
                    "children": {
                      "c606f8a3-cb48-4d89-bc98-306dc8aab9d2": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node85",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node84",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "1",
                          "2",
                          "3",
                          "4"
                        ],
                        "ra_id": "c39b6b82-a159-4e78-bdf7-61dab5b97dd6",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "identifie les fonctions critiques au regard de la sûreté de l’aviation civile ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "identifie les fonctions critiques au regard de la sûreté de l’aviation civile ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "ba1e01fd-d27e-45e8-918d-dd0fb9567731": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node86",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node84",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "1",
                          "2",
                          "3",
                          "4"
                        ],
                        "ra_id": "c34526ea-f232-4932-959d-5dd2df04345c",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "réalise une analyse d’impacts sur la sûreté en cas de perte de confidentialité, d’intégrité et/ou de disponibilité des fonctions identifiées ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "réalise une analyse d’impacts sur la sûreté en cas de perte de confidentialité, d’intégrité et/ou de disponibilité des fonctions identifiées ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "be720cc8-d058-4c20-8610-113887107bdb": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node87",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node84",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "1",
                          "2",
                          "3",
                          "4"
                        ],
                        "ra_id": "0f80efa8-9cf7-4b3a-9d63-9d3b47ddc3c7",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "identifie les événements redoutés et leur niveau de gravité.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "identifie les événements redoutés et leur niveau de gravité.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 3,
                      "to_do": 3
                    }
                  },
                  "634d9e36-a352-4818-931e-48b0a81cc84f": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node88",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.2.1",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "2",
                      "3",
                      "4"
                    ],
                    "ra_id": "358e5578-d83a-4a92-b28e-3e99ca95e4dc",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "De plus, l’opérateur :",
                    "style": "leaf",
                    "assessable": false,
                    "description": "De plus, l’opérateur :",
                    "children": {
                      "f556106b-0570-4352-8e4d-742615355eb8": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node89",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node88",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "2",
                          "3",
                          "4"
                        ],
                        "ra_id": "79ded77c-35da-4425-9971-d2f908b12597",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "établit des critères de risque, notamment :",
                        "style": "leaf",
                        "assessable": true,
                        "description": "établit des critères de risque, notamment :",
                        "children": {
                          "4957e283-0f9d-452e-a640-cc8410762826": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node90",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node89",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "2",
                              "3",
                              "4"
                            ],
                            "ra_id": "8b17051c-d8fc-45cc-b960-c135eaddcacd",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "les critères d’acceptation des risques ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "les critères d’acceptation des risques ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "b5bcfed0-1518-4517-91e0-6d8cb6b8ce12": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node91",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node89",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "2",
                              "3",
                              "4"
                            ],
                            "ra_id": "2426238a-688b-4b95-85f3-781127083660",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "les critères d’appréciation des risques.",
                            "style": "leaf",
                            "assessable": true,
                            "description": "les critères d’appréciation des risques.",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          }
                        },
                        "resultCounts": {
                          "not_assessed": 3,
                          "to_do": 3
                        }
                      },
                      "19e0dc8d-e018-4024-89e4-43541d91fa00": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node92",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node88",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "2",
                          "3",
                          "4"
                        ],
                        "ra_id": "4b6a5cc7-c564-4a2d-a052-c5ce1ef300d1",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "identifie les risques sur la base de son analyse d’impact ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "identifie les risques sur la base de son analyse d’impact ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "6f6988d6-7831-4f20-ba1b-a88ba7187683": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node93",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node88",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "2",
                          "3",
                          "4"
                        ],
                        "ra_id": "f2b6e278-be31-4466-93f2-b6d0a5dbce57",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "mène une analyse des risques visant à déterminer les niveaux de risques associés ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "mène une analyse des risques visant à déterminer les niveaux de risques associés ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "be7a482c-5b16-40e8-be52-e8ed342c142a": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node94",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node88",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "2",
                          "3",
                          "4"
                        ],
                        "ra_id": "010f227e-667e-4973-8e8e-bfb44cb2649a",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "évalue les risques visant à :",
                        "style": "leaf",
                        "assessable": true,
                        "description": "évalue les risques visant à :",
                        "children": {
                          "4b970baf-9ea8-48ae-ad92-e30f1179b1c0": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node95",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node94",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "2",
                              "3",
                              "4"
                            ],
                            "ra_id": "4d33c30f-6fb8-48d0-b0a9-bd3ca0178ce8",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "comparer les résultats de l’analyse de risque avec les critères de risques ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "comparer les résultats de l’analyse de risque avec les critères de risques ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "1c244387-2014-4bbd-94f8-2fbfe565b065": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node96",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node94",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "2",
                              "3",
                              "4"
                            ],
                            "ra_id": "93e33125-fb41-4142-b819-668d17f6d42e",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "prioriser les risques analysés.",
                            "style": "leaf",
                            "assessable": true,
                            "description": "prioriser les risques analysés.",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          }
                        },
                        "resultCounts": {
                          "not_assessed": 3,
                          "to_do": 3
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 8,
                      "to_do": 8
                    }
                  },
                  "79e51ced-df1b-4e21-82cf-00c274b7ebf8": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node97",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.2.1",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "4"
                    ],
                    "ra_id": "a887b00c-2bfe-4f65-b89e-a280142befa5",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "Enfin, l’opérateur associe à chaque risque identifié son propriétaire ou responsable.",
                    "style": "leaf",
                    "assessable": true,
                    "description": "Enfin, l’opérateur associe à chaque risque identifié son propriétaire ou responsable.",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 12,
                  "to_do": 12
                }
              },
              "596640e6-3008-4bf0-90ab-5d4dea1257cf": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.2.2",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.2",
                "ref_id": "4.2.2.2",
                "name": "Résultats de l’appréciation des risques",
                "implementation_groups": null,
                "ra_id": "ace4b133-58d4-4b1e-ad85-a69c5f4d6cf9",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "4.2.2.2 - Résultats de l’appréciation des risques",
                "style": "leaf",
                "assessable": false,
                "description": null,
                "children": {
                  "61330b11-87e1-40c4-9e62-60e481c1b669": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node99",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.2.2",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "1",
                      "2",
                      "3",
                      "4"
                    ],
                    "ra_id": "0462ae95-81d4-4cb1-bd19-9e81b381489d",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "Sur la base de l’analyse d’impact ou de l’appréciation des risques, l’opérateur identifie les systèmes d’information critiques à la sûreté et conserve des informations documentées comme preuves.",
                    "style": "leaf",
                    "assessable": true,
                    "description": "Sur la base de l’analyse d’impact ou de l’appréciation des risques, l’opérateur identifie les systèmes d’information critiques à la sûreté et conserve des informations documentées comme preuves.",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  },
                  "e6fe7cba-532e-42c5-ac0f-24e68dde7f09": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node100",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.2.2",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "2",
                      "3",
                      "4"
                    ],
                    "ra_id": "400104ea-53a2-4280-a692-57230a5250c8",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "En outre, l’opérateur :",
                    "style": "leaf",
                    "assessable": false,
                    "description": "En outre, l’opérateur :",
                    "children": {
                      "fa576248-8c4b-4f0c-aaf7-19a737e308f7": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node101",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node100",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "2",
                          "3",
                          "4"
                        ],
                        "ra_id": "eee0c8dc-6ea7-4297-bf73-df765e25e2a1",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "produit un compte-rendu des résultats de l’appréciation des risques détaillant :",
                        "style": "leaf",
                        "assessable": true,
                        "description": "produit un compte-rendu des résultats de l’appréciation des risques détaillant :",
                        "children": {
                          "d9a6dd2d-cf5f-4007-9d74-3c74ab5a1fcd": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node102",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node101",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "2",
                              "3",
                              "4"
                            ],
                            "ra_id": "bd75ee1c-56b2-42c8-ac28-e91000f38a0d",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "les conclusions des différentes activités, notamment la liste des risques appréciés et classés par ordre de priorité, en fonction des critères d’évaluation des risques définis ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "les conclusions des différentes activités, notamment la liste des risques appréciés et classés par ordre de priorité, en fonction des critères d’évaluation des risques définis ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "065f6260-35d4-4a4a-89e4-c9d026f830fa": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node103",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node101",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "2",
                              "3",
                              "4"
                            ],
                            "ra_id": "faecf119-e398-4aba-b20d-47ba71c73596",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "la liste des systèmes d’information critiques à la sûreté de l’aviation civile, identifiés.",
                            "style": "leaf",
                            "assessable": true,
                            "description": "la liste des systèmes d’information critiques à la sûreté de l’aviation civile, identifiés.",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          }
                        },
                        "resultCounts": {
                          "not_assessed": 3,
                          "to_do": 3
                        }
                      },
                      "40c5821e-c64a-47d0-b42c-c9195bf8e06c": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node104",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node100",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "2",
                          "3",
                          "4"
                        ],
                        "ra_id": "e9bf4092-4717-402b-9b08-93065eb161be",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "conserve des informations documentées comme preuves des résultats d’appréciation des risques.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "conserve des informations documentées comme preuves des résultats d’appréciation des risques.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 4,
                      "to_do": 4
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 5,
                  "to_do": 5
                }
              }
            },
            "resultCounts": {
              "not_assessed": 17,
              "to_do": 17
            }
          },
          "d95fc772-eed3-41df-bf85-b62b872ea0f0": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2",
            "ref_id": "4.2.3",
            "name": "Traitement des risques",
            "implementation_groups": null,
            "ra_id": "8378e225-cbb5-448e-acd2-bba51af0b23c",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "4.2.3 - Traitement des risques",
            "style": "leaf",
            "assessable": false,
            "description": null,
            "children": {
              "1eac947c-0dd5-49f9-b683-5876e5e144f7": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3.1",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3",
                "ref_id": "4.2.3.1",
                "name": "Activités du traitement des risques",
                "implementation_groups": null,
                "ra_id": "ce9b1094-6bf1-4def-97e1-cc96d88a251e",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "4.2.3.1 - Activités du traitement des risques",
                "style": "leaf",
                "assessable": false,
                "description": null,
                "children": {
                  "1c2d80e8-d032-412f-933e-67b3f227002c": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3.1.1",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3.1",
                    "ref_id": "4.2.3.1.1",
                    "name": "Élaboration du plan d’actions",
                    "implementation_groups": null,
                    "ra_id": "db530c87-5fb4-4792-977c-325208865732",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "4.2.3.1.1 - Élaboration du plan d’actions",
                    "style": "leaf",
                    "assessable": false,
                    "description": null,
                    "children": {
                      "ebe59ae0-9a23-4f86-9095-87f2539a691f": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node108",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3.1.1",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "1",
                          "2",
                          "3",
                          "4"
                        ],
                        "ra_id": "80f2ef8d-d074-4a69-9c3b-053cb1275f1f",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "L’opérateur élabore un plan d’actions de mise en œuvre des 38 mesures de sécurité des systèmes d’information standards détaillées dans l’annexe 1 ; et précisant",
                        "style": "leaf",
                        "assessable": true,
                        "description": "L’opérateur élabore un plan d’actions de mise en œuvre des 38 mesures de sécurité des systèmes d’information standards détaillées dans l’annexe 1 ; et précisant",
                        "children": {
                          "c2dab89d-6329-4693-933c-dda5e661a532": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node109",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node108",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "1",
                              "2",
                              "3",
                              "4"
                            ],
                            "ra_id": "528562b8-8539-429e-b055-cee03eafb659",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "les priorités ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "les priorités ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "ac183c72-6ab0-406b-bd2d-358ca7096686": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node110",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node108",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "1",
                              "2",
                              "3",
                              "4"
                            ],
                            "ra_id": "d037ac49-d64f-4629-b9b9-a4a15cc69442",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "les délais de mise en œuvre ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "les délais de mise en œuvre ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "891368d7-e755-4158-aac3-89739dbc2f5e": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node111",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node108",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "1",
                              "2",
                              "3",
                              "4"
                            ],
                            "ra_id": "6f2f217a-0d3d-40ba-9baf-7393b2f5aa48",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "le cas échéant, les raisons ne permettant pas de mettre en œuvre la mesure de sécurité des systèmes d’information.",
                            "style": "leaf",
                            "assessable": true,
                            "description": "le cas échéant, les raisons ne permettant pas de mettre en œuvre la mesure de sécurité des systèmes d’information.",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          }
                        },
                        "resultCounts": {
                          "not_assessed": 4,
                          "to_do": 4
                        }
                      },
                      "368540ad-9d5d-453a-90b4-df954290ed80": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node112",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3.1.1",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "786ab66d-59b2-47b6-90bb-3a9cbf520fb1",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "En outre, l’opérateur complète le plan d’actions avec les 19 mesures de sécurité des systèmes d’information renforcées détaillées dans l’annexe 1.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "En outre, l’opérateur complète le plan d’actions avec les 19 mesures de sécurité des systèmes d’information renforcées détaillées dans l’annexe 1.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 5,
                      "to_do": 5
                    }
                  },
                  "dba319f6-19e8-44ce-84f9-d154d21f4502": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3.1.2",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3.1",
                    "ref_id": "4.2.3.1.2",
                    "name": "Actions et mesures complémentaires pour le traitement du risque",
                    "implementation_groups": null,
                    "ra_id": "7df28e3a-e67a-4c6e-a0a3-db1c0976bbcf",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "4.2.3.1.2 - Actions et mesures complémentaires pour le traitement du risque",
                    "style": "leaf",
                    "assessable": false,
                    "description": null,
                    "children": {
                      "a06ada43-416f-4e5d-8e80-d89ca988497d": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node114",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3.1.2",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "e5d3a4c4-8ff5-4905-8a56-8ebca77a1b41",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "Sur la base des résultats de l’appréciation des risque, l’opérateur définit pour chacun des risques s’il :\n- maintient le risque, dans le cas où il considère que le risque identifié est acceptable en l’état ;\n- réduit le niveau de risque par l’introduction, la suppression ou la modification des mesures de sécurité des systèmes d’information ;\n- refuse le risque en évitant l’activité ou la situation qui donne lieu à un risque ;\n- partage le risque avec une autre partie capable de gérer de manière plus efficace le risque, afin que le risque résiduel puisse être réapprécié et jugé acceptable.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "Sur la base des résultats de l’appréciation des risque, l’opérateur définit pour chacun des risques s’il :\n- maintient le risque, dans le cas où il considère que le risque identifié est acceptable en l’état ;\n- réduit le niveau de risque par l’introduction, la suppression ou la modification des mesures de sécurité des systèmes d’information ;\n- refuse le risque en évitant l’activité ou la situation qui donne lieu à un risque ;\n- partage le risque avec une autre partie capable de gérer de manière plus efficace le risque, afin que le risque résiduel puisse être réapprécié et jugé acceptable.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "b81dc6dc-0259-4f91-9355-8ebdf18d36fb": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node115",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3.1.2",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "c28eb507-5079-4c31-82d0-97b5550f48ea",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "L’opérateur détermine alors, la ou les mesures complémentaires permettant de traiter le risque conformément à l’action choisie.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "L’opérateur détermine alors, la ou les mesures complémentaires permettant de traiter le risque conformément à l’action choisie.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 2,
                      "to_do": 2
                    }
                  },
                  "de716fe2-5940-4964-a263-e153b29d286e": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3.1.3.",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3.1",
                    "ref_id": "4.2.3.1.3.",
                    "name": "Élaboration du plan de traitement des risques",
                    "implementation_groups": null,
                    "ra_id": "57f74252-ec73-4c9d-b0fe-145404b0f4b4",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "4.2.3.1.3. - Élaboration du plan de traitement des risques",
                    "style": "leaf",
                    "assessable": false,
                    "description": null,
                    "children": {
                      "d6aebd66-e739-4a67-b524-912c8866aead": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node117",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3.1.3.",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "ce144ef1-8684-43ef-8e2d-19ab20386800",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "L’opérateur élabore un plan de traitement des risques permettant d’identifier :",
                        "style": "leaf",
                        "assessable": true,
                        "description": "L’opérateur élabore un plan de traitement des risques permettant d’identifier :",
                        "children": {
                          "0c606a3a-4bdf-4767-902f-0542308ae40b": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node118",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node117",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "3",
                              "4"
                            ],
                            "ra_id": "c5b27af1-30e4-470e-a885-ad171c2913f2",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "Les mesures de sécurité des systèmes d’information :",
                            "style": "leaf",
                            "assessable": true,
                            "description": "Les mesures de sécurité des systèmes d’information :",
                            "children": {
                              "e7591bb2-a054-44b3-b722-f47238f4a416": {
                                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node119",
                                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node118",
                                "ref_id": null,
                                "name": null,
                                "implementation_groups": [
                                  "3",
                                  "4"
                                ],
                                "ra_id": "82ffcdf3-e0bb-4481-82ff-1ff0b0b38919",
                                "status": "to_do",
                                "result": "not_assessed",
                                "is_scored": false,
                                "score": null,
                                "max_score": 100,
                                "mapping_inference": {},
                                "status_display": "To do",
                                "status_i18n": "toDo",
                                "result_i18n": "notAssessed",
                                "node_content": "du plan d’action ;",
                                "style": "leaf",
                                "assessable": true,
                                "description": "du plan d’action ;",
                                "children": {},
                                "resultCounts": {
                                  "not_assessed": 1,
                                  "to_do": 1
                                }
                              },
                              "0d052d4d-1bea-4ec9-9bcd-aee79940843d": {
                                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node120",
                                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node118",
                                "ref_id": null,
                                "name": null,
                                "implementation_groups": [
                                  "3",
                                  "4"
                                ],
                                "ra_id": "509452b2-b512-44b6-bfd6-ec8ca8a784a9",
                                "status": "to_do",
                                "result": "not_assessed",
                                "is_scored": false,
                                "score": null,
                                "max_score": 100,
                                "mapping_inference": {},
                                "status_display": "To do",
                                "status_i18n": "toDo",
                                "result_i18n": "notAssessed",
                                "node_content": "complémentaires déterminées supra et les risques qu’elles traitent.",
                                "style": "leaf",
                                "assessable": true,
                                "description": "complémentaires déterminées supra et les risques qu’elles traitent.",
                                "children": {},
                                "resultCounts": {
                                  "not_assessed": 1,
                                  "to_do": 1
                                }
                              }
                            },
                            "resultCounts": {
                              "not_assessed": 3,
                              "to_do": 3
                            }
                          },
                          "218264de-df6f-4db9-b3f5-31be78c2a67e": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node121",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node117",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "3",
                              "4"
                            ],
                            "ra_id": "cbd8dc52-2d38-4ee2-8546-f2f331763e8f",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "leurs priorités et ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "leurs priorités et ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "955d436d-6596-49be-8bed-6c0ff5fffe8e": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node122",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node117",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "3",
                              "4"
                            ],
                            "ra_id": "fdaa308e-2e09-46a0-a126-29c71a0c2489",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "leurs délais de mise en œuvre ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "leurs délais de mise en œuvre ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "951218b2-b927-43a5-b8d0-2375c2bce660": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node123",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node117",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "3",
                              "4"
                            ],
                            "ra_id": "34489843-340e-4aff-9697-2728988a25de",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "le cas échéant, les raisons ne permettant pas de les mettre en œuvre.",
                            "style": "leaf",
                            "assessable": true,
                            "description": "le cas échéant, les raisons ne permettant pas de les mettre en œuvre.",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          }
                        },
                        "resultCounts": {
                          "not_assessed": 7,
                          "to_do": 7
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 7,
                      "to_do": 7
                    }
                  },
                  "79f73093-f4be-4aae-a12b-24510a22627d": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3.1.4",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3.1",
                    "ref_id": "4.2.3.1.4",
                    "name": "Évaluation des risques résiduels  ",
                    "implementation_groups": null,
                    "ra_id": "7197b58d-458e-4076-aa12-0009db280e1e",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "4.2.3.1.4 - Évaluation des risques résiduels  ",
                    "style": "leaf",
                    "assessable": false,
                    "description": null,
                    "children": {
                      "7965b57f-6f5a-4684-bb6f-a7dfb8f88449": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node125",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3.1.4",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "45dfe2eb-6baa-4698-ae97-5e5950f02350",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "L’opérateur évalue les risques résiduels, après l’application des mesures de sécurité des systèmes d’information définies dans le plan de traitement des risques.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "L’opérateur évalue les risques résiduels, après l’application des mesures de sécurité des systèmes d’information définies dans le plan de traitement des risques.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  },
                  "c893b93e-60ee-4641-bec4-c3b266675268": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3.1.5",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3.1",
                    "ref_id": "4.2.3.1.5",
                    "name": "Approbation des risques",
                    "implementation_groups": null,
                    "ra_id": "43fb65e8-92be-48f8-b7e2-d547c3ba7409",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "4.2.3.1.5 - Approbation des risques",
                    "style": "leaf",
                    "assessable": false,
                    "description": null,
                    "children": {
                      "b2f39386-93ec-43ed-abdd-476fb160e39d": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node127",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3.1.5",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "1",
                          "2",
                          "3",
                          "4"
                        ],
                        "ra_id": "7563f056-143f-46fa-9cf3-7d2447326af2",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "L’opérateur formalise l’approbation par la direction :",
                        "style": "leaf",
                        "assessable": false,
                        "description": "L’opérateur formalise l’approbation par la direction :",
                        "children": {
                          "4ef825ce-92e4-4fdd-a87f-d554d52288fc": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node128",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node127",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "1",
                              "2",
                              "3",
                              "4"
                            ],
                            "ra_id": "39bfd69c-5358-471f-a8f1-68b700af56c4",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "de la liste des systèmes d’informations critiques à la sûreté de l’aviation civile identifiés ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "de la liste des systèmes d’informations critiques à la sûreté de l’aviation civile identifiés ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "8652e642-f26d-4879-a6d0-a5b0686f3cd9": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node129",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node127",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "1",
                              "2",
                              "3",
                              "4"
                            ],
                            "ra_id": "f136ac71-cc41-4712-8052-50aa273fa91a",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "du plan d’actions de mise en œuvre des mesures de sécurité des systèmes d’information.",
                            "style": "leaf",
                            "assessable": true,
                            "description": "du plan d’actions de mise en œuvre des mesures de sécurité des systèmes d’information.",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          }
                        },
                        "resultCounts": {
                          "not_assessed": 2,
                          "to_do": 2
                        }
                      },
                      "3c6cc7b9-fb3c-4f07-aca4-211433328e36": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node130",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3.1.5",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "2",
                          "3",
                          "4"
                        ],
                        "ra_id": "babb6935-c5b2-4b79-b17d-4e07749dba24",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "En outre, l’opérateur formalise l’approbation par la direction du compte-rendu d’appréciation des risques.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "En outre, l’opérateur formalise l’approbation par la direction du compte-rendu d’appréciation des risques.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "21ececc7-50ff-4581-a88b-cc82f5f433b2": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node131",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3.1.5",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "9636e31f-202e-40a0-a6df-4933925051d4",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "Puis, l’opérateur formalise :",
                        "style": "leaf",
                        "assessable": false,
                        "description": "Puis, l’opérateur formalise :",
                        "children": {
                          "8707cdf4-c380-442b-9ddf-d58ea73ebcfa": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node132",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node131",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "3",
                              "4"
                            ],
                            "ra_id": "da7cdbf4-d7d3-4754-87f4-96b3e5bd3d12",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "l’approbation du plan de traitement des risques ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "l’approbation du plan de traitement des risques ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "ccd84dd2-7e23-4e31-b1c9-4bc9ee93b541": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node133",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node131",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "3",
                              "4"
                            ],
                            "ra_id": "466d3376-e970-4648-9b22-61962f62c36c",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "l’acceptation des risques résiduels, auprès de la direction.",
                            "style": "leaf",
                            "assessable": true,
                            "description": "l’acceptation des risques résiduels, auprès de la direction.",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          }
                        },
                        "resultCounts": {
                          "not_assessed": 2,
                          "to_do": 2
                        }
                      },
                      "cb306130-c964-4592-aeb5-d059a7c5a3eb": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node134",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3.1.5",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "c15228f3-a989-4da5-b5c7-b4c3d886d5e7",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "Enfin, l’opérateur formalise l’acceptation des risques résiduels, auprès des propriétaires ou responsables des risques.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "Enfin, l’opérateur formalise l’acceptation des risques résiduels, auprès des propriétaires ou responsables des risques.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 6,
                      "to_do": 6
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 21,
                  "to_do": 21
                }
              },
              "6bd53d68-cce3-4032-847e-b0d110b2103d": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3.2",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3",
                "ref_id": "4.2.3.2",
                "name": "Résultats du traitement des risques",
                "implementation_groups": [
                  "1",
                  "2",
                  "3",
                  "4"
                ],
                "ra_id": "0d19919f-79f5-49db-b4aa-4806221f663a",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "4.2.3.2 - Résultats du traitement des risques",
                "style": "leaf",
                "assessable": false,
                "description": null,
                "children": {
                  "fef8691b-4a98-480c-b23a-5299e953e073": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node136",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3.2",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "1",
                      "2",
                      "3",
                      "4"
                    ],
                    "ra_id": "69ef3377-3acf-409b-aab1-e147fc5be2dd",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "L’opérateur :",
                    "style": "leaf",
                    "assessable": false,
                    "description": "L’opérateur :",
                    "children": {
                      "7b232410-c8d1-4869-bc6c-02d242e7eb87": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node137",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node136",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "1",
                          "2",
                          "3",
                          "4"
                        ],
                        "ra_id": "fcac1eac-755f-441c-aa63-2f5a3b1e0c36",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "produit un rapport comprenant  :",
                        "style": "leaf",
                        "assessable": true,
                        "description": "produit un rapport comprenant  :",
                        "children": {
                          "f5f0010d-4bec-4d6e-bf7a-d00878c6e325": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node138",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node137",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "1",
                              "2",
                              "3",
                              "4"
                            ],
                            "ra_id": "5c791ea8-b36d-4643-a623-f3ee8045b73e",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "la liste approuvée des systèmes d’informations critiques à la sûreté tels qu’identifiés ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "la liste approuvée des systèmes d’informations critiques à la sûreté tels qu’identifiés ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "07f4fe46-5af1-417e-9a43-f96df248fe3b": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node139",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node137",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "1",
                              "2",
                              "3",
                              "4"
                            ],
                            "ra_id": "b2221507-de3f-4bf7-8134-406ceb065693",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "le plan d’actions approuvé relatif à la mise en œuvre des mesures de sécurité des systèmes d’information.",
                            "style": "leaf",
                            "assessable": true,
                            "description": "le plan d’actions approuvé relatif à la mise en œuvre des mesures de sécurité des systèmes d’information.",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          }
                        },
                        "resultCounts": {
                          "not_assessed": 3,
                          "to_do": 3
                        }
                      },
                      "fe0aef81-ec4d-4f4e-b6f2-936ba88aabf9": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node140",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node136",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "1",
                          "2",
                          "3",
                          "4"
                        ],
                        "ra_id": "5b5fb7e1-2666-4061-83c7-ec52a612bef1",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "conserve des informations documentées comme preuves des résultats du traitement des risques.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "conserve des informations documentées comme preuves des résultats du traitement des risques.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 4,
                      "to_do": 4
                    }
                  },
                  "dc9ad6f3-82ee-4185-a6ad-2123b36e20a1": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node141",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3.2",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "2",
                      "3",
                      "4"
                    ],
                    "ra_id": "795f5006-7f10-4fc0-a340-12d033afe5bb",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "Puis, l’opérateur complète le rapport approuvé en incluant le compte-rendu d’appréciation des risques.",
                    "style": "leaf",
                    "assessable": true,
                    "description": "Puis, l’opérateur complète le rapport approuvé en incluant le compte-rendu d’appréciation des risques.",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  },
                  "500dc6b2-b42d-4d84-ac0c-ff2d8ee0472b": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node142",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.3.2",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "9d3eb6c0-117b-44af-aa42-fc85843685a8",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "Enfin l’opérateur complète le rapport avec :",
                    "style": "leaf",
                    "assessable": false,
                    "description": "Enfin l’opérateur complète le rapport avec :",
                    "children": {
                      "cbf384e2-7777-4df4-8448-f7e44521b447": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node143",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node142",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "f2f78dca-489f-4df4-ad7a-32ff07a66151",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "le plan approuvé de traitement des risques ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "le plan approuvé de traitement des risques ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "45a9ff0f-31d4-42be-a559-cd12454550dc": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node144",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node142",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "084fe572-6bc9-4f12-9852-52c2584316d7",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "l’évaluation des risques résiduels acceptés.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "l’évaluation des risques résiduels acceptés.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 2,
                      "to_do": 2
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 7,
                  "to_do": 7
                }
              }
            },
            "resultCounts": {
              "not_assessed": 28,
              "to_do": 28
            }
          },
          "fe47c424-72c7-4574-9029-cb8d0bc5bc5c": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.4",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2",
            "ref_id": "4.2.4",
            "name": "Mise en œuvre des mesures de sécurité des systèmes d’information",
            "implementation_groups": null,
            "ra_id": "c4e22b6c-335d-4e00-9468-cf1e85b83130",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "4.2.4 - Mise en œuvre des mesures de sécurité des systèmes d’information",
            "style": "leaf",
            "assessable": false,
            "description": null,
            "children": {
              "04071f4f-9308-445d-bf1a-dd8a8d50cada": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node146",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.4",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "1",
                  "2",
                  "3",
                  "4"
                ],
                "ra_id": "310342f8-0503-44b9-a80a-bda8abe97170",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "L’opérateur :",
                "style": "leaf",
                "assessable": false,
                "description": "L’opérateur :",
                "children": {
                  "521805f2-69e0-408f-b371-90dfc0b3ad60": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node147",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node146",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "1",
                      "2",
                      "3",
                      "4"
                    ],
                    "ra_id": "d45b2d69-82ed-4482-80fb-36105a1900d4",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "met en œuvre : ",
                    "style": "leaf",
                    "assessable": false,
                    "description": "met en œuvre : ",
                    "children": {
                      "422119cf-623d-48cb-b3c4-714cc1e98831": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node148",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node147",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "1",
                          "2",
                          "3",
                          "4"
                        ],
                        "ra_id": "6e2804a1-44f9-49aa-85f9-49035caefa0d",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "les mesures standards 1,2 et 4, et ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "les mesures standards 1,2 et 4, et ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "1aa51e66-7ff6-4177-bd55-3a31ef3a3685": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node149",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node147",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "1",
                          "2",
                          "3",
                          "4"
                        ],
                        "ra_id": "ffcac0f1-c43a-4047-a6fb-14bf3902305b",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "au moins 10% des mesures identifiées dans le plan d’action ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "au moins 10% des mesures identifiées dans le plan d’action ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 2,
                      "to_do": 2
                    }
                  },
                  "ab7e9ae4-eea7-4536-b7cb-4ae68ac82097": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node150",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node146",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "1",
                      "2",
                      "3",
                      "4"
                    ],
                    "ra_id": "f855f69a-7b7d-4408-b6a6-05f9c2fca746",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "produit un tableau de bord de suivi d’avancement du plan d’actions ;",
                    "style": "leaf",
                    "assessable": true,
                    "description": "produit un tableau de bord de suivi d’avancement du plan d’actions ;",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  },
                  "a52b4922-65b5-48bd-a051-8d27ef5485a8": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node151",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node146",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "1",
                      "2",
                      "3",
                      "4"
                    ],
                    "ra_id": "daf78629-b88a-4c9c-be43-c86df1a8ff12",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "conserve des informations documentées comme preuves des résultats de la gestion des risques.",
                    "style": "leaf",
                    "assessable": true,
                    "description": "conserve des informations documentées comme preuves des résultats de la gestion des risques.",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 4,
                  "to_do": 4
                }
              },
              "2a42acb0-f7e8-4cf1-b273-2fad96abf854": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node152",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.4",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "2",
                  "3",
                  "4"
                ],
                "ra_id": "fbfb108a-15a3-4a08-ad51-1e80f9e26269",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "En outre, l’opérateur met en œuvre au moins 50% des mesures identifiées dans le plan d’actions.",
                "style": "leaf",
                "assessable": true,
                "description": "En outre, l’opérateur met en œuvre au moins 50% des mesures identifiées dans le plan d’actions.",
                "children": {},
                "resultCounts": {
                  "not_assessed": 1,
                  "to_do": 1
                }
              },
              "c6caa054-ae67-46cb-b194-778faa50f79a": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node153",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:4.2.4",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "3",
                  "4"
                ],
                "ra_id": "a528993f-404f-45ab-947f-5e7e94fdcb23",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "Puis, l’opérateur applique les mesures de sécurité des systèmes d’information en s’appuyant sur la mise en œuvre du SMSI détaillée au § 5.3.",
                "style": "leaf",
                "assessable": true,
                "description": "Puis, l’opérateur applique les mesures de sécurité des systèmes d’information en s’appuyant sur la mise en œuvre du SMSI détaillée au § 5.3.",
                "children": {},
                "resultCounts": {
                  "not_assessed": 1,
                  "to_do": 1
                }
              }
            },
            "resultCounts": {
              "not_assessed": 6,
              "to_do": 6
            }
          }
        },
        "resultCounts": {
          "not_assessed": 52,
          "to_do": 52
        }
      }
    },
    "resultCounts": {
      "not_assessed": 74,
      "to_do": 74
    }
  },
  "261a2e31-75ca-45c5-8266-bd466fce9dee": {
    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5",
    "parent_urn": null,
    "ref_id": "5",
    "name": "Système de management de la sécurité de l’information",
    "implementation_groups": null,
    "ra_id": "8b6c0f44-9cf4-43e8-84cf-bba2f255eb21",
    "status": "to_do",
    "result": "not_assessed",
    "is_scored": false,
    "score": null,
    "max_score": 100,
    "mapping_inference": {},
    "status_display": "To do",
    "status_i18n": "toDo",
    "result_i18n": "notAssessed",
    "node_content": "5 - Système de management de la sécurité de l’information",
    "style": "node",
    "assessable": false,
    "description": null,
    "children": {
      "ff7928d6-f2bc-4315-b448-509860f8d1dd": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.1",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5",
        "ref_id": "5.1",
        "name": "Définition du SMSI",
        "implementation_groups": null,
        "ra_id": "cee15c4e-c423-4cfd-b24c-bb5eef245565",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "5.1 - Définition du SMSI",
        "style": "leaf",
        "assessable": false,
        "description": null,
        "children": {
          "ec41035a-beb6-4f6a-b97d-c3747bb50d12": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.1.1",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.1",
            "ref_id": "5.1.1",
            "name": "Stratégie du SMSI",
            "implementation_groups": null,
            "ra_id": "e7a27f4e-4170-441a-bb79-5e0131c0fa98",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "5.1.1 - Stratégie du SMSI",
            "style": "leaf",
            "assessable": false,
            "description": null,
            "children": {
              "0180d7ee-b092-40bb-be5c-116514725aa0": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.1.1.1",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.1.1",
                "ref_id": "5.1.1.1",
                "name": "Missions et enjeux",
                "implementation_groups": null,
                "ra_id": "934030e5-55a4-4531-8466-2e15619643f2",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "5.1.1.1 - Missions et enjeux",
                "style": "leaf",
                "assessable": false,
                "description": null,
                "children": {
                  "4ab50e9a-2377-4561-af2f-711f3d57db82": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node158",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.1.1.1",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "716edf27-2c0b-4577-b16f-e7473650915a",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "Outre les dispositions prévues au § 4.1.1. du présent document, l’opérateur identifie en fonction des missions, les enjeux externes et internes pertinents qui influent sur la capacité à obtenir le(s) résultat(s) attendu(s) du SMSI, notamment :",
                    "style": "leaf",
                    "assessable": true,
                    "description": "Outre les dispositions prévues au § 4.1.1. du présent document, l’opérateur identifie en fonction des missions, les enjeux externes et internes pertinents qui influent sur la capacité à obtenir le(s) résultat(s) attendu(s) du SMSI, notamment :",
                    "children": {
                      "5697434d-9f4a-472a-9f64-307754f2129a": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node159",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node158",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "204a9385-4f2a-400a-a69d-21ae994099e7",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "les contraintes externes :",
                        "style": "leaf",
                        "assessable": true,
                        "description": "les contraintes externes :",
                        "children": {
                          "a8ce69b7-2739-421b-84aa-fe899771e8cb": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node160",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node159",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "3",
                              "4"
                            ],
                            "ra_id": "cda73323-b563-4f0c-bc61-b1d792955cf3",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "le règlements (UE) n°2015/1998 [1] ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "le règlements (UE) n°2015/1998 [1] ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "00117475-fb32-4701-bc09-5cff1136d56b": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node161",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node159",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "3",
                              "4"
                            ],
                            "ra_id": "2799850c-caa4-43dd-a3bb-2487517318a6",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "les lois et textes nationaux : Loi de programmation militaire, loi de transposition de la directive NIS – Décrets et Arrêtés associés, le cas échéant ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "les lois et textes nationaux : Loi de programmation militaire, loi de transposition de la directive NIS – Décrets et Arrêtés associés, le cas échéant ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          }
                        },
                        "resultCounts": {
                          "not_assessed": 3,
                          "to_do": 3
                        }
                      },
                      "dce9408f-cd64-4912-a12b-c51588df7cfa": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node162",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node158",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "938aadf7-b90e-4773-93ed-b0c34abb574a",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "les contraintes internes.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "les contraintes internes.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 5,
                      "to_do": 5
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 5,
                  "to_do": 5
                }
              },
              "d9709c8e-3de9-421b-acda-8cd7e707b9ee": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.1.1.2",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.1.1",
                "ref_id": "5.1.1.2",
                "name": "Besoin et attentes des parties intéressées",
                "implementation_groups": null,
                "ra_id": "ee275adf-2ddc-404f-999b-6f8fc4a98026",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "5.1.1.2 - Besoin et attentes des parties intéressées",
                "style": "leaf",
                "assessable": false,
                "description": null,
                "children": {
                  "9c70adc8-c9d1-455d-b000-6161d325c5af": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node164",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.1.1.2",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "e670ead9-ce07-47d0-bc3f-aacc27862430",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "Outre les dispositions prévues au 4.1.2. relatives aux prestataires et fournisseurs, l’opérateur identifie :",
                    "style": "leaf",
                    "assessable": true,
                    "description": "Outre les dispositions prévues au 4.1.2. relatives aux prestataires et fournisseurs, l’opérateur identifie :",
                    "children": {
                      "3e621573-4b11-495b-9506-f219d6bf8de8": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node165",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node164",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "b4d522d0-6303-4f3e-affc-2effda4de8a7",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "les parties intéressées concernées par le système de management de la sécurité de l’information :",
                        "style": "leaf",
                        "assessable": true,
                        "description": "les parties intéressées concernées par le système de management de la sécurité de l’information :",
                        "children": {
                          "e1c4b473-342b-4059-9725-dc41e0d62ba1": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node166",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node165",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "3",
                              "4"
                            ],
                            "ra_id": "2966651d-bb8b-4e2c-af6b-f2da92ee7de1",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "les clients ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "les clients ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "720925eb-94ef-48ec-b427-11e87e1fbadc": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node167",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node165",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "3",
                              "4"
                            ],
                            "ra_id": "6d46818b-721b-4cfa-97fd-1a6d5801ad5e",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "les partenaires qui sont :",
                            "style": "leaf",
                            "assessable": true,
                            "description": "les partenaires qui sont :",
                            "children": {
                              "d05b4e43-c8e5-4005-b130-711fd8439584": {
                                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node168",
                                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node167",
                                "ref_id": null,
                                "name": null,
                                "implementation_groups": [
                                  "3",
                                  "4"
                                ],
                                "ra_id": "55b83760-17c9-42c5-97b4-81b8fe2b8106",
                                "status": "to_do",
                                "result": "not_assessed",
                                "is_scored": false,
                                "score": null,
                                "max_score": 100,
                                "mapping_inference": {},
                                "status_display": "To do",
                                "status_i18n": "toDo",
                                "result_i18n": "notAssessed",
                                "node_content": "les organisations avec lesquelles elle échange des informations pour assurer les missions critiques au regard de la sûreté ;",
                                "style": "leaf",
                                "assessable": true,
                                "description": "les organisations avec lesquelles elle échange des informations pour assurer les missions critiques au regard de la sûreté ;",
                                "children": {},
                                "resultCounts": {
                                  "not_assessed": 1,
                                  "to_do": 1
                                }
                              },
                              "2b712102-1a0e-455c-b57d-b4054c0ebe91": {
                                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node169",
                                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node167",
                                "ref_id": null,
                                "name": null,
                                "implementation_groups": [
                                  "3",
                                  "4"
                                ],
                                "ra_id": "f14c1bfc-66fb-4995-a4d3-1a9941789e4e",
                                "status": "to_do",
                                "result": "not_assessed",
                                "is_scored": false,
                                "score": null,
                                "max_score": 100,
                                "mapping_inference": {},
                                "status_display": "To do",
                                "status_i18n": "toDo",
                                "result_i18n": "notAssessed",
                                "node_content": "les prestataires de services et fournisseurs d’équipements ;",
                                "style": "leaf",
                                "assessable": true,
                                "description": "les prestataires de services et fournisseurs d’équipements ;",
                                "children": {},
                                "resultCounts": {
                                  "not_assessed": 1,
                                  "to_do": 1
                                }
                              },
                              "f1ec8311-2985-40ba-be4c-ce45cbd3fb09": {
                                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node170",
                                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node167",
                                "ref_id": null,
                                "name": null,
                                "implementation_groups": [
                                  "3",
                                  "4"
                                ],
                                "ra_id": "3a9f7657-a50f-4d8a-8d8c-4b34e37d3581",
                                "status": "to_do",
                                "result": "not_assessed",
                                "is_scored": false,
                                "score": null,
                                "max_score": 100,
                                "mapping_inference": {},
                                "status_display": "To do",
                                "status_i18n": "toDo",
                                "result_i18n": "notAssessed",
                                "node_content": "toute autre personne ou organisation susceptible d’affecter ou d’être affectée par une décision ou une activité du SMSI ;",
                                "style": "leaf",
                                "assessable": true,
                                "description": "toute autre personne ou organisation susceptible d’affecter ou d’être affectée par une décision ou une activité du SMSI ;",
                                "children": {},
                                "resultCounts": {
                                  "not_assessed": 1,
                                  "to_do": 1
                                }
                              },
                              "d8fe476e-d870-436f-b516-e56e48f4d05f": {
                                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node171",
                                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node167",
                                "ref_id": null,
                                "name": null,
                                "implementation_groups": [
                                  "3",
                                  "4"
                                ],
                                "ra_id": "74dd00ac-1950-405f-94a8-aace4ba188c6",
                                "status": "to_do",
                                "result": "not_assessed",
                                "is_scored": false,
                                "score": null,
                                "max_score": 100,
                                "mapping_inference": {},
                                "status_display": "To do",
                                "status_i18n": "toDo",
                                "result_i18n": "notAssessed",
                                "node_content": "les autorités compétentes.",
                                "style": "leaf",
                                "assessable": true,
                                "description": "les autorités compétentes.",
                                "children": {},
                                "resultCounts": {
                                  "not_assessed": 1,
                                  "to_do": 1
                                }
                              }
                            },
                            "resultCounts": {
                              "not_assessed": 5,
                              "to_do": 5
                            }
                          }
                        },
                        "resultCounts": {
                          "not_assessed": 7,
                          "to_do": 7
                        }
                      },
                      "dbf7e771-8e78-4dd1-9107-828fadc5a6fe": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node172",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node164",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "282eb8c5-5237-4608-a197-9feb816676a5",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "les exigences relatives à la sécurité des systèmes d’information à faire appliquer aux parties intéressées. Elles sont d’ordre :",
                        "style": "leaf",
                        "assessable": true,
                        "description": "les exigences relatives à la sécurité des systèmes d’information à faire appliquer aux parties intéressées. Elles sont d’ordre :",
                        "children": {
                          "6d43110e-d6d9-4566-8a5d-521069ed035e": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node173",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node172",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "3",
                              "4"
                            ],
                            "ra_id": "e24c7298-0c47-4244-877d-cac895772441",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "règlementaire, notamment celles en matière de contrôle d’antécédent, de sensibilisation et de formation ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "règlementaire, notamment celles en matière de contrôle d’antécédent, de sensibilisation et de formation ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "2a765cb6-0494-40e3-8534-ee3122bb7004": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node174",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node172",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "3",
                              "4"
                            ],
                            "ra_id": "897a5526-b0ac-49cf-bd1b-b590c1ce55d5",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "contractuel et garantissent que les parties intéressées appliquent les exigences de cybersécurité définies et mises en œuvre par l’opérateur.",
                            "style": "leaf",
                            "assessable": true,
                            "description": "contractuel et garantissent que les parties intéressées appliquent les exigences de cybersécurité définies et mises en œuvre par l’opérateur.",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          }
                        },
                        "resultCounts": {
                          "not_assessed": 3,
                          "to_do": 3
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 11,
                      "to_do": 11
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 11,
                  "to_do": 11
                }
              },
              "26ebd838-675a-445f-9e5e-eb789f5cb6a5": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.1.1.3",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.1.1",
                "ref_id": "5.1.1.3",
                "name": "Domaine d’application et périmètre",
                "implementation_groups": null,
                "ra_id": "142165f0-0611-43ac-b230-39072af9d7c3",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "5.1.1.3 - Domaine d’application et périmètre",
                "style": "leaf",
                "assessable": false,
                "description": null,
                "children": {
                  "825ff652-0eb4-4ceb-a8f1-53c2f76d4fef": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node176",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.1.1.3",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "c964bddc-6e67-4bc8-a2db-ac15c2a6ecbd",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "L’opérateur détermine le domaine d’application du SMSI, à savoir les limites et l’applicabilité. Pour ce faire, il prend en compte :",
                    "style": "leaf",
                    "assessable": true,
                    "description": "L’opérateur détermine le domaine d’application du SMSI, à savoir les limites et l’applicabilité. Pour ce faire, il prend en compte :",
                    "children": {
                      "3ab0552a-ed7f-4d0c-9d1a-4c38d86fdc2e": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node177",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node176",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "4218a7d4-a797-46d5-9e43-95a805be8792",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "les enjeux externes et internes ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "les enjeux externes et internes ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "96e29527-883c-400a-bdbe-e4cc565861e0": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node178",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node176",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "673579f4-ea54-44e2-b510-001556e817c9",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "les exigences ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "les exigences ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "ee107ea2-0c4f-476d-b857-8c24c8f10ae4": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node179",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node176",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "b172947e-d9e4-4d47-bbb6-968150f20cf1",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "les interfaces et les dépendances existant entre les activités réalisées par l’organisation et celles réalisées par d’autres organisations.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "les interfaces et les dépendances existant entre les activités réalisées par l’organisation et celles réalisées par d’autres organisations.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 4,
                      "to_do": 4
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 4,
                  "to_do": 4
                }
              },
              "f8307f91-ca16-401d-a2f2-c6e74845fd1e": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.1.1.4",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.1.1",
                "ref_id": "5.1.1.4",
                "name": "Interface avec les autres systèmes de management",
                "implementation_groups": null,
                "ra_id": "0137b9d2-5178-44d3-90e3-13195adef5cd",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "5.1.1.4 - Interface avec les autres systèmes de management",
                "style": "leaf",
                "assessable": false,
                "description": null,
                "children": {
                  "6f298ce9-866b-473c-b58b-0188f51d3349": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node181",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.1.1.4",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "f0eb4c0b-8baf-41e2-8060-43bbeea758a9",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "L’opérateur établit et formalise l’articulation entre le SMSI et les autres systèmes de management existants, qui peuvent être :",
                    "style": "leaf",
                    "assessable": true,
                    "description": "L’opérateur établit et formalise l’articulation entre le SMSI et les autres systèmes de management existants, qui peuvent être :",
                    "children": {
                      "84a80f30-9c2d-4190-8296-e0d8fdb0ea47": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node182",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node181",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "878a77a0-5283-4485-9f71-7f7e222ff14d",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "un Système de Gestion de la Sécurité de l’aviation civile (Safety Management System, SMS) ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "un Système de Gestion de la Sécurité de l’aviation civile (Safety Management System, SMS) ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "fee18f16-d216-4cf2-b00d-d8f815793499": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node183",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node181",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "271a32b6-1880-49f8-ab71-efa6316c47b7",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "un Système de Gestion de la Sûreté (Security Management System, SeMS).",
                        "style": "leaf",
                        "assessable": true,
                        "description": "un Système de Gestion de la Sûreté (Security Management System, SeMS).",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 3,
                      "to_do": 3
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 3,
                  "to_do": 3
                }
              }
            },
            "resultCounts": {
              "not_assessed": 23,
              "to_do": 23
            }
          },
          "bbaabb22-9783-4a1f-9687-77b9b958d041": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.1.2",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.1",
            "ref_id": "5.1.2",
            "name": null,
            "implementation_groups": null,
            "ra_id": "1af07147-9426-4f0b-90be-be7d1f07ae19",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "5.1.2",
            "style": "leaf",
            "assessable": false,
            "description": null,
            "children": {
              "76a2d1b7-bae6-41e1-8df5-28e131262094": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node185",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.1.2",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "4"
                ],
                "ra_id": "0af260ee-1228-4167-837b-cc6cd72d0442",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "Outre les dispositions prévues au § 4.1.4.3, l’opérateur :",
                "style": "leaf",
                "assessable": false,
                "description": "Outre les dispositions prévues au § 4.1.4.3, l’opérateur :",
                "children": {
                  "6d02684d-5d37-4a5a-b63f-83fb28c1d7d0": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node186",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node185",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "4"
                    ],
                    "ra_id": "ebc0d799-6725-4c47-9032-cc6e16905a98",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "s’assure que les équipes managériales sont formées à :",
                    "style": "leaf",
                    "assessable": false,
                    "description": "s’assure que les équipes managériales sont formées à :",
                    "children": {
                      "87f69d1e-0aec-4d1e-8710-922b2135f65a": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node187",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node186",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "2b6b1774-ace1-49e1-84f4-04808e736747",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "l’audit interne d’un SMSI ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "l’audit interne d’un SMSI ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "4f881289-7f98-43c8-8f0b-425dd661995b": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node188",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node186",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "a3daac39-a1bf-4aac-a06c-0b55be2e0b46",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "la gestion des incidents de cybersécurité, en cohérence avec les tâches qui leur sont confiées.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "la gestion des incidents de cybersécurité, en cohérence avec les tâches qui leur sont confiées.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 2,
                      "to_do": 2
                    }
                  },
                  "c53ae0b4-ac21-4286-8b1a-a896a0683d41": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node189",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node185",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "4"
                    ],
                    "ra_id": "51a9d391-acca-4ea2-8bab-d65766966e21",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "conserve des informations documentées appropriées comme preuves.",
                    "style": "leaf",
                    "assessable": true,
                    "description": "conserve des informations documentées appropriées comme preuves.",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 3,
                  "to_do": 3
                }
              }
            },
            "resultCounts": {
              "not_assessed": 3,
              "to_do": 3
            }
          },
          "54618a54-ec20-4ef6-86d0-e25ab07f81d9": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.1.3",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.1",
            "ref_id": "5.1.3",
            "name": "Documentation",
            "implementation_groups": null,
            "ra_id": "192efed1-79f7-4a42-b430-741496e5ff49",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "5.1.3 - Documentation",
            "style": "leaf",
            "assessable": false,
            "description": null,
            "children": {
              "7ba9d9a4-997d-45ed-a5e4-9dcb04cac901": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node191",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.1.3",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "3",
                  "4"
                ],
                "ra_id": "7b6c39cd-f659-4c7d-8f6a-2e649f4c0343",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "L’opérateur décrit à travers une procédure de gestion documentaire, la manière dont il maîtrise les informations documentées.",
                "style": "leaf",
                "assessable": true,
                "description": "L’opérateur décrit à travers une procédure de gestion documentaire, la manière dont il maîtrise les informations documentées.",
                "children": {},
                "resultCounts": {
                  "not_assessed": 1,
                  "to_do": 1
                }
              },
              "7d6faea4-8654-43f8-b62b-1b31fe00290b": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node192",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.1.3",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "3",
                  "4"
                ],
                "ra_id": "326e67e0-11bb-4149-bc93-79308bda8bd4",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "La procédure de gestion documentaire précise :",
                "style": "leaf",
                "assessable": false,
                "description": "La procédure de gestion documentaire précise :",
                "children": {
                  "65f7715c-6ed9-49dc-aa41-c8639e5f5e53": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node193",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node192",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "7aa7604e-3bb4-4e10-a3f0-6cda9f1e997c",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "l’identification des types d’informations à documenter (imposé réglementairement ou jugé nécessaires à l’efficacité du système de management de la sécurité de l’information) ; ",
                    "style": "leaf",
                    "assessable": true,
                    "description": "l’identification des types d’informations à documenter (imposé réglementairement ou jugé nécessaires à l’efficacité du système de management de la sécurité de l’information) ; ",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  },
                  "ce1034ed-47bc-4f8c-9ad0-b9e638fbd777": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node194",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node192",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "c9797f0c-c304-42b1-b49b-67b4b2edb5a7",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "les dispositions à appliquer lors de la création et de la mise à jour des informations documentées de l’opérateur. En particulier, l’opérateur s’assure que les éléments suivants sont appropriés :",
                    "style": "leaf",
                    "assessable": true,
                    "description": "les dispositions à appliquer lors de la création et de la mise à jour des informations documentées de l’opérateur. En particulier, l’opérateur s’assure que les éléments suivants sont appropriés :",
                    "children": {
                      "5de5d014-4b61-4200-b933-56a1859145d7": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node195",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node194",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "bafb6564-88e7-4785-8559-9e5f7bad64af",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "identification et description (par exemple titre, date, auteur, numéro de référence) ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "identification et description (par exemple titre, date, auteur, numéro de référence) ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "25998c77-4896-4b05-a972-44e4b825d181": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node196",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node194",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "11e4f81f-fd88-4183-999e-46147de53d90",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "format (par exemple langue, version logicielle, graphique) et support (par exemple papier, électronique) ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "format (par exemple langue, version logicielle, graphique) et support (par exemple papier, électronique) ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "bbb874a6-5d3d-4018-986e-c39b8fc4cdb2": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node197",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node194",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "c2aaad04-95d1-4062-938b-3de81b448358",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "examen et approbation du caractère approprié et pertinent des informations.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "examen et approbation du caractère approprié et pertinent des informations.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 4,
                      "to_do": 4
                    }
                  },
                  "941d01eb-6770-4673-be21-51946be38111": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node198",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node192",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "db9e2c5e-9dfa-479f-83a9-06cf4b43cac2",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "l’objectif du contrôle exercé par l’opérateur, à savoir s’assurer que les informations documentées sont :",
                    "style": "leaf",
                    "assessable": true,
                    "description": "l’objectif du contrôle exercé par l’opérateur, à savoir s’assurer que les informations documentées sont :",
                    "children": {
                      "e6539c7f-cf88-4577-895a-00c7cecc0bfa": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node199",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node198",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "ad9686f7-6c72-47b4-92e6-a4219a32acdf",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "disponibles et conviennent à l’utilisation, où et quand elles sont nécessaires ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "disponibles et conviennent à l’utilisation, où et quand elles sont nécessaires ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "2394235a-c264-4955-b461-805ecbc07a5a": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node200",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node198",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "77a13457-fe46-43a3-928d-f7e8db63e690",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "correctement protégées (par exemple de toute perte de confidentialité, utilisation inappropriée ou perte d’intégrité).",
                        "style": "leaf",
                        "assessable": true,
                        "description": "correctement protégées (par exemple de toute perte de confidentialité, utilisation inappropriée ou perte d’intégrité).",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 3,
                      "to_do": 3
                    }
                  },
                  "2fcab278-439d-42e5-970d-9941d37f777a": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node201",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node192",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "61dce5b9-cd2c-4bd1-9d9a-a20b5c21a570",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "le contrôle exercé concerne, quand applicables :",
                    "style": "leaf",
                    "assessable": true,
                    "description": "le contrôle exercé concerne, quand applicables :",
                    "children": {
                      "2d5c28b7-f86d-4ebe-973f-1a0c45a51cba": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node202",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node201",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "2c9405f1-452b-4443-9598-ae8152fcd501",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "la distribution, l’accès, la récupération et l’utilisation ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "la distribution, l’accès, la récupération et l’utilisation ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "0b7cb0b3-2522-453e-925e-e6bd9be6c79f": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node203",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node201",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "7c0ba573-8577-41e8-8f95-5dd5b78846fb",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "le stockage et la conservation, y compris la préservation de la lisibilité ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "le stockage et la conservation, y compris la préservation de la lisibilité ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "023db62d-09ca-4582-aa37-f2306992ee1b": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node204",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node201",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "12c3b5bb-2a28-44f2-8797-0c29774a2585",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "le contrôle des modifications;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "le contrôle des modifications;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "28a23739-c3a6-46a6-856e-65e6fd0ee9fb": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node205",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node201",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "a2529b8e-39ac-4be3-8487-f375a00cbcc9",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "la durée de conservation et suppression.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "la durée de conservation et suppression.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 5,
                      "to_do": 5
                    }
                  },
                  "cab35929-2f69-4c06-a485-ed7724700ebb": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node206",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node192",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "8a8d5267-f446-400f-80fe-10ffb43e2abc",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "les informations documentées d’origine externe que l’opérateur juge nécessaires à la planification et au fonctionnement du SMSI sont identifiées et maîtrisées.",
                    "style": "leaf",
                    "assessable": true,
                    "description": "les informations documentées d’origine externe que l’opérateur juge nécessaires à la planification et au fonctionnement du SMSI sont identifiées et maîtrisées.",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 14,
                  "to_do": 14
                }
              }
            },
            "resultCounts": {
              "not_assessed": 15,
              "to_do": 15
            }
          },
          "5e23f4a0-33d3-40a2-8b02-55032c0b164a": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.1.4",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.1",
            "ref_id": "5.1.4",
            "name": "Communication",
            "implementation_groups": null,
            "ra_id": "e6649a3e-1f6e-4ad2-a034-f2999623548f",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "5.1.4 - Communication",
            "style": "leaf",
            "assessable": false,
            "description": null,
            "children": {
              "1cf66f21-36aa-46a2-9032-8c8b165f38ea": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node208",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.1.4",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "3",
                  "4"
                ],
                "ra_id": "a364a5ef-7f17-490f-bdbb-d0592cc3a779",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "L’opérateur détermine les besoins de communication interne et externe pertinents pour le SMSI, et notamment :",
                "style": "leaf",
                "assessable": false,
                "description": "L’opérateur détermine les besoins de communication interne et externe pertinents pour le SMSI, et notamment :",
                "children": {
                  "90da42f3-cbd2-4fbd-9dde-16b5e03cccbd": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node209",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node208",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "2b110e52-4b54-427c-bd97-d234b12866cc",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "sur quels sujets communiquer ;",
                    "style": "leaf",
                    "assessable": false,
                    "description": "sur quels sujets communiquer ;",
                    "children": {},
                    "resultCounts": {}
                  },
                  "dadd756b-1174-4712-ac35-914f67d84141": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node210",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node208",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "49824f95-2d18-42e8-b615-2f03c977a5c3",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "à quels moments communiquer ;",
                    "style": "leaf",
                    "assessable": false,
                    "description": "à quels moments communiquer ;",
                    "children": {},
                    "resultCounts": {}
                  },
                  "909a1d3d-05c6-4c0e-928b-35d5d50791da": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node211",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node208",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "61b2f489-cd8d-4ce5-a94c-444743e0960e",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "avec qui communiquer ;",
                    "style": "leaf",
                    "assessable": false,
                    "description": "avec qui communiquer ;",
                    "children": {},
                    "resultCounts": {}
                  },
                  "ae44ad22-685e-4dc8-9d26-9dfe2825a72b": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node212",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node208",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "d597072d-efc9-4944-bc1c-e6f8eb8e12c7",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "qui doit communiquer ;",
                    "style": "leaf",
                    "assessable": false,
                    "description": "qui doit communiquer ;",
                    "children": {},
                    "resultCounts": {}
                  },
                  "7960d9fd-561b-4d10-b844-af3b870e60a2": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node213",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node208",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "4ed29345-f703-4ec3-be3e-1f9e0fe2d07a",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "les processus par lesquels la communication doit s’effectuer.",
                    "style": "leaf",
                    "assessable": false,
                    "description": "les processus par lesquels la communication doit s’effectuer.",
                    "children": {},
                    "resultCounts": {}
                  }
                },
                "resultCounts": {}
              }
            },
            "resultCounts": {}
          }
        },
        "resultCounts": {
          "not_assessed": 41,
          "to_do": 41
        }
      },
      "d524ccb0-ee98-4ce6-b239-8ceaafcefd4a": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.2",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5",
        "ref_id": "5.2",
        "name": "Planification du SMSI",
        "implementation_groups": null,
        "ra_id": "0237ef6b-6b2f-49cf-b0e9-423da2205f53",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "5.2 - Planification du SMSI",
        "style": "leaf",
        "assessable": false,
        "description": null,
        "children": {
          "e6345ce6-4d5b-44ee-91a9-97f7f08e1fab": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node215",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.2",
            "ref_id": null,
            "name": null,
            "implementation_groups": [
              "3",
              "4"
            ],
            "ra_id": "a56363a4-5ac0-4e4f-a2e8-3d2838dd4c09",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "L’opérateur planifie le SMSI en s’appuyant sur la gestion des risques de niveau de conformité 3 et plus.",
            "style": "leaf",
            "assessable": true,
            "description": "L’opérateur planifie le SMSI en s’appuyant sur la gestion des risques de niveau de conformité 3 et plus.",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          }
        },
        "resultCounts": {
          "not_assessed": 1,
          "to_do": 1
        }
      },
      "a0f825d0-c206-4c84-ba4c-c9bbe016777d": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.3",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5",
        "ref_id": "5.3",
        "name": "Mise en œuvre du SMSI",
        "implementation_groups": null,
        "ra_id": "dcae2a08-f5ce-4fe8-8518-2ced7c696079",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "5.3 - Mise en œuvre du SMSI",
        "style": "leaf",
        "assessable": false,
        "description": null,
        "children": {
          "610d3132-06c5-41d5-8620-dfb355551aa5": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.3.1",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.3",
            "ref_id": "5.3.1",
            "name": "Organisation de la gestion des risques",
            "implementation_groups": null,
            "ra_id": "d86f8812-be2a-419e-99c5-75470818d9db",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "5.3.1 - Organisation de la gestion des risques",
            "style": "leaf",
            "assessable": false,
            "description": null,
            "children": {
              "2372d0e0-a6af-4a66-ba06-e8798738e946": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node218",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.3.1",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "3",
                  "4"
                ],
                "ra_id": "38c239b8-0141-4afd-98c2-0c59958be12c",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "L’opérateur définit l’organisation de la gestion des risques et en précise :",
                "style": "leaf",
                "assessable": true,
                "description": "L’opérateur définit l’organisation de la gestion des risques et en précise :",
                "children": {
                  "cd3c45e1-5613-4915-a6e2-fc0841a3e471": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node219",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node218",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "8dae9dfa-4ad4-4764-b809-ab2ad9c823e5",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "la structure et le positionnement ;",
                    "style": "leaf",
                    "assessable": true,
                    "description": "la structure et le positionnement ;",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  },
                  "29f5803a-d1b3-4a37-86a5-af29ce44e175": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node220",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node218",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "86da5e93-4339-4241-8c09-810afcfa4b30",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "les responsabilités des différents participants ;",
                    "style": "leaf",
                    "assessable": true,
                    "description": "les responsabilités des différents participants ;",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  },
                  "35399905-b782-445c-bd4f-48fdb1eba57a": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node221",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node218",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "d3f68844-b3ac-4a15-903b-4c6d29c4bf67",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "la périodicité et/ou les événements significatifs déclenchant une réunion ;",
                    "style": "leaf",
                    "assessable": true,
                    "description": "la périodicité et/ou les événements significatifs déclenchant une réunion ;",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  },
                  "34a51ba3-1bf5-4c5d-b91e-f164d3960764": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node222",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node218",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "5fcce133-0c40-47db-a89a-10d3162599e1",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "les différents indicateurs de suivi d’avancement du plan de traitement des risques.",
                    "style": "leaf",
                    "assessable": true,
                    "description": "les différents indicateurs de suivi d’avancement du plan de traitement des risques.",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 5,
                  "to_do": 5
                }
              }
            },
            "resultCounts": {
              "not_assessed": 5,
              "to_do": 5
            }
          },
          "9377e897-d88c-4f8c-9168-6ba13b8fe4f5": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.3.2",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.3",
            "ref_id": "5.3.2",
            "name": "Missions de la gestion des risques",
            "implementation_groups": null,
            "ra_id": "3a3263a2-c21e-4842-b7c4-1167a838cb01",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "5.3.2 - Missions de la gestion des risques",
            "style": "leaf",
            "assessable": false,
            "description": null,
            "children": {
              "e10ea45d-2891-4e78-b35c-bd9cdb44c498": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node224",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.3.2",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "3",
                  "4"
                ],
                "ra_id": "bd093243-01d4-4fc8-ade1-5daf81122c73",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "Au travers de cette organisation, l’opérateur :",
                "style": "leaf",
                "assessable": false,
                "description": "Au travers de cette organisation, l’opérateur :",
                "children": {
                  "b462d712-6bc5-4f13-9c50-7387508a06ef": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node225",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node224",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "aec2a872-744e-46b2-931a-f4324de38261",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "procède à une réappréciation des risques et/ou ;",
                    "style": "leaf",
                    "assessable": true,
                    "description": "procède à une réappréciation des risques et/ou ;",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  },
                  "c7036efe-0801-4ebc-88c3-1d6b90770983": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node226",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node224",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "5bf3ef25-859e-4b06-94c6-585e239e9920",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "planifie et met en œuvre :",
                    "style": "leaf",
                    "assessable": true,
                    "description": "planifie et met en œuvre :",
                    "children": {
                      "73b9582b-1910-4cce-a41e-6b0019be550b": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node227",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node226",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "0060f922-f677-4414-b903-160fe20ee9de",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "les mesures standards 1 et 4  et renforcée 2 ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "les mesures standards 1 et 4  et renforcée 2 ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "530f0c99-4fe8-4328-abb7-4ce4b9bb00a3": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node228",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node226",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "a57bafef-64f9-452a-9f32-5f3454a94010",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "au moins 70% des mesures standards ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "au moins 70% des mesures standards ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "a4b2b97d-26a4-4867-970b-f965e661ccec": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node229",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node226",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "2da74465-5023-4c89-a586-ce53fc253f0c",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "au moins 20% des mesures renforcées ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "au moins 20% des mesures renforcées ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "bb581061-8f85-4598-818e-b6dec28c2451": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node230",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node226",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "d5cca485-35ba-4d02-ba34-519194ae034b",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "les mesures complémentaires identifiées dans le plan de traitement des risques.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "les mesures complémentaires identifiées dans le plan de traitement des risques.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 5,
                      "to_do": 5
                    }
                  },
                  "0f03a016-e642-4ccf-a4a3-75dbf2451321": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node231",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node224",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "f3307ff3-0ceb-40d3-8414-4949916e83e5",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "contrôle l’avancée du plan de traitement des risques.",
                    "style": "leaf",
                    "assessable": false,
                    "description": "contrôle l’avancée du plan de traitement des risques.",
                    "children": {},
                    "resultCounts": {}
                  }
                },
                "resultCounts": {
                  "not_assessed": 6,
                  "to_do": 6
                }
              },
              "e66403ed-bf16-4f5f-92c5-0b431bc86e46": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node232",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.3.2",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "4"
                ],
                "ra_id": "c1b544eb-5fb6-4559-9781-ba92552eacc4",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "En outre, l’opérateur planifie et met en œuvre :",
                "style": "leaf",
                "assessable": false,
                "description": "En outre, l’opérateur planifie et met en œuvre :",
                "children": {
                  "b3a724c9-9dcf-4ca1-a446-990ea0a6e470": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node233",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node232",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "4"
                    ],
                    "ra_id": "6e765f6a-0563-46e1-9c92-9716c978e8dc",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "au moins 80% des mesures standards;",
                    "style": "leaf",
                    "assessable": true,
                    "description": "au moins 80% des mesures standards;",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  },
                  "7c3c2099-457f-46ca-a499-3ab802c70e5c": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node234",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node232",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "4"
                    ],
                    "ra_id": "4d31f4a4-99cc-4124-8c73-b0bdd1d5a93b",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "au moins 50% des mesures renforcées.",
                    "style": "leaf",
                    "assessable": true,
                    "description": "au moins 50% des mesures renforcées.",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 2,
                  "to_do": 2
                }
              }
            },
            "resultCounts": {
              "not_assessed": 8,
              "to_do": 8
            }
          },
          "55c8db1e-cb80-4bba-b3ee-c4d5774a27fe": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.3.3",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.3",
            "ref_id": "5.3.3",
            "name": "Résultats de la gestion des risques",
            "implementation_groups": null,
            "ra_id": "78dd01b6-b4be-449f-8824-23bd7f526d84",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "5.3.3 - Résultats de la gestion des risques",
            "style": "leaf",
            "assessable": false,
            "description": null,
            "children": {
              "28b337f1-74b0-455f-b710-d7399bea0848": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node236",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.3.3",
                "ref_id": null,
                "name": null,
                "implementation_groups": [
                  "3",
                  "4"
                ],
                "ra_id": "a16497af-58e7-43f4-8ac8-91705a0f8293",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "L’opérateur :",
                "style": "leaf",
                "assessable": false,
                "description": "L’opérateur :",
                "children": {
                  "a340b14c-68f4-4cac-88c5-2d147b0189a2": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node237",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node236",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "c20028f6-1a93-4ffd-bd1a-85bb5254351f",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "produit un tableau de bord de suivi d’avancement du plan de traitement des risques ;",
                    "style": "leaf",
                    "assessable": true,
                    "description": "produit un tableau de bord de suivi d’avancement du plan de traitement des risques ;",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  },
                  "c5f592f5-5751-48c9-bbc6-16a6f2323e27": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node238",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node236",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "f1c899b7-cbcc-49b1-8ba5-135130c1683f",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "conserve des informations documentées comme preuves des résultats de la gestion des risques.",
                    "style": "leaf",
                    "assessable": true,
                    "description": "conserve des informations documentées comme preuves des résultats de la gestion des risques.",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 2,
                  "to_do": 2
                }
              }
            },
            "resultCounts": {
              "not_assessed": 2,
              "to_do": 2
            }
          }
        },
        "resultCounts": {
          "not_assessed": 15,
          "to_do": 15
        }
      },
      "45f04bd9-8fd7-4e0a-ba64-c64b98714a3e": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5",
        "ref_id": "5.4",
        "name": "Évaluation et amélioration du SMSI",
        "implementation_groups": null,
        "ra_id": "4dcfb801-2d27-4396-b07e-683e71ccf2c7",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "5.4 - Évaluation et amélioration du SMSI",
        "style": "leaf",
        "assessable": false,
        "description": null,
        "children": {
          "323a129c-3617-4771-8c28-7394e514cd27": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.1",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4",
            "ref_id": "5.4.1",
            "name": "Évaluation des performances de sécurité",
            "implementation_groups": null,
            "ra_id": "ffaece99-93e3-4983-aa62-fd0e9a11519c",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "5.4.1 - Évaluation des performances de sécurité",
            "style": "leaf",
            "assessable": false,
            "description": null,
            "children": {
              "65c878f6-3e56-4915-8dac-1529dde3156e": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.1.1",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.1",
                "ref_id": "5.4.1.1",
                "name": "Organisation de l’évaluation des performances de sécurité",
                "implementation_groups": null,
                "ra_id": "c35aa070-ca0a-4f35-8893-7b792db694d0",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "5.4.1.1 - Organisation de l’évaluation des performances de sécurité",
                "style": "leaf",
                "assessable": false,
                "description": null,
                "children": {
                  "a80e14cb-34ff-47de-951c-d75fd45a07ca": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node242",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.1.1",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "4"
                    ],
                    "ra_id": "4b7433d0-3315-4299-a989-036ce1a0df10",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "L’opérateur définit l’organisation de l’évaluation des performances et précise :",
                    "style": "leaf",
                    "assessable": true,
                    "description": "L’opérateur définit l’organisation de l’évaluation des performances et précise :",
                    "children": {
                      "b1cf8022-d170-4511-bf95-cfdd05ed49b8": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node243",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node242",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "87d4a0a7-b7aa-49b9-b312-3a592db3ec18",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "la structure et le positionnement ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "la structure et le positionnement ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "b4bba11c-0d34-45fa-9b17-7c59ccccc7ef": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node244",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node242",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "758e44d6-5747-45e7-af1b-4e3a4378734b",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "les responsabilités des différents participants ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "les responsabilités des différents participants ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "ab7f551b-7b50-4ea4-96e7-ec16d0a3fb5f": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node245",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node242",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "fd1ac624-0e51-431f-aafc-6e69f0fb0b54",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "la périodicité et/ou les événements significatifs déclenchant une réunion ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "la périodicité et/ou les événements significatifs déclenchant une réunion ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "248ea202-6da6-45fe-afce-fe6d8dd0480a": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node246",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node242",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "ddbf08e4-607f-4127-adcf-fc59c249ce2a",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "les indicateurs :",
                        "style": "leaf",
                        "assessable": false,
                        "description": "les indicateurs :",
                        "children": {
                          "92004982-9226-40e3-a9e4-6b55065c46a4": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node247",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node246",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "4"
                            ],
                            "ra_id": "0e46613e-255a-4ec6-b798-39f7efd2aa23",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "de conformité du système de management de la sécurité de l’information ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "de conformité du système de management de la sécurité de l’information ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "b9c23a19-ef3d-4eb9-a97c-ca07a351b5ed": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node248",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node246",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "4"
                            ],
                            "ra_id": "9082b4ad-2ba3-42b5-b480-0371cfa42de0",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "d’efficacité de la sécurité.",
                            "style": "leaf",
                            "assessable": true,
                            "description": "d’efficacité de la sécurité.",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          }
                        },
                        "resultCounts": {
                          "not_assessed": 2,
                          "to_do": 2
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 6,
                      "to_do": 6
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 6,
                  "to_do": 6
                }
              },
              "196231e4-776e-46a4-aeab-7f11c63d2f80": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.1.2",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.1",
                "ref_id": "5.4.1.2",
                "name": "Missions de l’évaluation des performances",
                "implementation_groups": null,
                "ra_id": "018329e5-dd97-4a81-9514-6467bb09f8f6",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "5.4.1.2 - Missions de l’évaluation des performances",
                "style": "leaf",
                "assessable": false,
                "description": null,
                "children": {
                  "474ddf10-2e7f-439e-9e95-8d268863c740": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node250",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.1.2",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "4"
                    ],
                    "ra_id": "ae034477-353e-445c-a7e7-44a7f1a93653",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "",
                    "style": "leaf",
                    "assessable": false,
                    "description": null,
                    "children": {
                      "7edbb76f-dd38-4135-aecd-b6786b847955": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node251",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node250",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "5c0de4aa-876b-4891-998c-c2fe15381c92",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "Au travers de cette organisation, l’opérateur évalue l’efficacité :",
                        "style": "leaf",
                        "assessable": false,
                        "description": "Au travers de cette organisation, l’opérateur évalue l’efficacité :",
                        "children": {
                          "f4da1686-4662-42d3-ad5b-dd1fbb9b2d5d": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node252",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node251",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "4"
                            ],
                            "ra_id": "ff831189-3b06-4757-84bd-b73965ec3984",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "de la gestion des risques :",
                            "style": "leaf",
                            "assessable": true,
                            "description": "de la gestion des risques :",
                            "children": {
                              "08e6fa39-3f09-495c-a917-c2551dac5353": {
                                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node253",
                                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node252",
                                "ref_id": null,
                                "name": null,
                                "implementation_groups": [
                                  "4"
                                ],
                                "ra_id": "7107cf2c-d7f0-4df0-be2b-9df39ded2212",
                                "status": "to_do",
                                "result": "not_assessed",
                                "is_scored": false,
                                "score": null,
                                "max_score": 100,
                                "mapping_inference": {},
                                "status_display": "To do",
                                "status_i18n": "toDo",
                                "result_i18n": "notAssessed",
                                "node_content": "Appréciation des risques ;",
                                "style": "leaf",
                                "assessable": true,
                                "description": "Appréciation des risques ;",
                                "children": {},
                                "resultCounts": {
                                  "not_assessed": 1,
                                  "to_do": 1
                                }
                              },
                              "d0b97bc6-e882-4b88-85d3-913530597a42": {
                                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node254",
                                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node252",
                                "ref_id": null,
                                "name": null,
                                "implementation_groups": [
                                  "4"
                                ],
                                "ra_id": "52315704-84bc-4442-bca6-43dac0771125",
                                "status": "to_do",
                                "result": "not_assessed",
                                "is_scored": false,
                                "score": null,
                                "max_score": 100,
                                "mapping_inference": {},
                                "status_display": "To do",
                                "status_i18n": "toDo",
                                "result_i18n": "notAssessed",
                                "node_content": "Traitement des risques.",
                                "style": "leaf",
                                "assessable": true,
                                "description": "Traitement des risques.",
                                "children": {},
                                "resultCounts": {
                                  "not_assessed": 1,
                                  "to_do": 1
                                }
                              }
                            },
                            "resultCounts": {
                              "not_assessed": 3,
                              "to_do": 3
                            }
                          },
                          "33026fdb-31d0-4504-9805-2c43216bc771": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node255",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node251",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "4"
                            ],
                            "ra_id": "7d1f9596-0d6a-4755-9544-946422061f53",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "des mesures inscrites dans le plan de traitement des risques.",
                            "style": "leaf",
                            "assessable": true,
                            "description": "des mesures inscrites dans le plan de traitement des risques.",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          }
                        },
                        "resultCounts": {
                          "not_assessed": 4,
                          "to_do": 4
                        }
                      },
                      "6f45db81-0829-4612-a046-8ab8ec47b133": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node256",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node250",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "a6e215a5-948e-4ed1-8094-a12d755b5700",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "Par rapport :",
                        "style": "leaf",
                        "assessable": false,
                        "description": "Par rapport :",
                        "children": {
                          "b2c948bf-2dcc-4598-a51e-45cb1fec948f": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node257",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node256",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "4"
                            ],
                            "ra_id": "b0abdaf1-c294-41f1-b985-a447b8735ccc",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "aux objectifs de sécurité des systèmes d’information définis dans la stratégie ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "aux objectifs de sécurité des systèmes d’information définis dans la stratégie ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "f2fd6de2-3fe6-4578-94d7-d835de071ac1": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node258",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node256",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "4"
                            ],
                            "ra_id": "0c199d4e-67f0-467a-a086-fffbc747312e",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "au retour d’expérience de la gestion des incidents.",
                            "style": "leaf",
                            "assessable": true,
                            "description": "au retour d’expérience de la gestion des incidents.",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          }
                        },
                        "resultCounts": {
                          "not_assessed": 2,
                          "to_do": 2
                        }
                      },
                      "8113258c-3466-4146-bb5a-6ff159b42b07": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node259",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node250",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "118e3700-63f2-4650-aca4-2876d609ea4b",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "En s’appuyant sur :",
                        "style": "leaf",
                        "assessable": false,
                        "description": "En s’appuyant sur :",
                        "children": {
                          "7f697772-bb28-46cf-a082-47f46d1f9eaa": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node260",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node259",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "4"
                            ],
                            "ra_id": "954dfe77-cf5d-41c1-86c4-382e8cd94e91",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "les résultats :",
                            "style": "leaf",
                            "assessable": false,
                            "description": "les résultats :",
                            "children": {
                              "18528041-9b80-4c18-bb90-c7f0f2058132": {
                                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node261",
                                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node260",
                                "ref_id": null,
                                "name": null,
                                "implementation_groups": [
                                  "4"
                                ],
                                "ra_id": "75b7dbea-3651-4e24-b224-5d24e031a9ae",
                                "status": "to_do",
                                "result": "not_assessed",
                                "is_scored": false,
                                "score": null,
                                "max_score": 100,
                                "mapping_inference": {},
                                "status_display": "To do",
                                "status_i18n": "toDo",
                                "result_i18n": "notAssessed",
                                "node_content": "des audits internes ;",
                                "style": "leaf",
                                "assessable": true,
                                "description": "des audits internes ;",
                                "children": {},
                                "resultCounts": {
                                  "not_assessed": 1,
                                  "to_do": 1
                                }
                              },
                              "dd61145e-3ac4-4599-a96c-5381ceeadf0b": {
                                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node262",
                                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node260",
                                "ref_id": null,
                                "name": null,
                                "implementation_groups": [
                                  "4"
                                ],
                                "ra_id": "c2936ac2-ce31-4229-9f06-8d8c42d2caad",
                                "status": "to_do",
                                "result": "not_assessed",
                                "is_scored": false,
                                "score": null,
                                "max_score": 100,
                                "mapping_inference": {},
                                "status_display": "To do",
                                "status_i18n": "toDo",
                                "result_i18n": "notAssessed",
                                "node_content": "des audits des autorités compétentes.",
                                "style": "leaf",
                                "assessable": true,
                                "description": "des audits des autorités compétentes.",
                                "children": {},
                                "resultCounts": {
                                  "not_assessed": 1,
                                  "to_do": 1
                                }
                              }
                            },
                            "resultCounts": {
                              "not_assessed": 2,
                              "to_do": 2
                            }
                          },
                          "53315fb2-eb1e-45c7-87e6-dac0ab495bce": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node263",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node259",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "4"
                            ],
                            "ra_id": "a5d023d7-cb4c-4a7c-912b-22ac69f5a2dc",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "son retour d’expérience.",
                            "style": "leaf",
                            "assessable": true,
                            "description": "son retour d’expérience.",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          }
                        },
                        "resultCounts": {
                          "not_assessed": 3,
                          "to_do": 3
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 9,
                      "to_do": 9
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 9,
                  "to_do": 9
                }
              },
              "7c50ed21-1525-42cb-a008-5fdd1d519a6a": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.1.3",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.1",
                "ref_id": "5.4.1.3",
                "name": "Résultats de l’évaluation des performances",
                "implementation_groups": null,
                "ra_id": "ac51a796-9384-4f20-b396-c807d5847821",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "5.4.1.3 - Résultats de l’évaluation des performances",
                "style": "leaf",
                "assessable": false,
                "description": null,
                "children": {
                  "1adeadda-ad46-4a8b-a6a0-91624933ec7c": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node265",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.1.3",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "4"
                    ],
                    "ra_id": "11ee38f1-ab79-4fb6-a4f7-3a7895d32d93",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "L’opérateur :",
                    "style": "leaf",
                    "assessable": false,
                    "description": "L’opérateur :",
                    "children": {
                      "354f55da-29a8-419c-bc67-1dbfbf225452": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node266",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node265",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "3d32956b-c96f-4942-a6e1-c1b8892c3e46",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "produit un tableau de bord de suivi des performances de sécurité ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "produit un tableau de bord de suivi des performances de sécurité ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "1b286b5d-cbc6-4a03-9466-2a19a3c4a997": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node267",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node265",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "329833c5-3d1e-4fb4-830f-d1c2790f1e7f",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "conserve des informations documentées comme preuves des résultats d’évaluation des performances.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "conserve des informations documentées comme preuves des résultats d’évaluation des performances.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 2,
                      "to_do": 2
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 2,
                  "to_do": 2
                }
              }
            },
            "resultCounts": {
              "not_assessed": 17,
              "to_do": 17
            }
          },
          "889ce714-1729-46bc-ae16-95bbca3f5456": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.2",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4",
            "ref_id": "5.4.2",
            "name": "Audits internes",
            "implementation_groups": null,
            "ra_id": "0c021919-900c-45ae-9435-ecf8b9dc3aeb",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "5.4.2 - Audits internes",
            "style": "leaf",
            "assessable": false,
            "description": null,
            "children": {
              "919928aa-fa85-42ff-8d6b-4832d1ebaf15": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.2.1",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.2",
                "ref_id": "5.4.2.1",
                "name": "Objectifs des audits internes",
                "implementation_groups": null,
                "ra_id": "19367ef1-2984-40c4-9653-b1eb7bc88859",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "5.4.2.1 - Objectifs des audits internes",
                "style": "leaf",
                "assessable": false,
                "description": null,
                "children": {
                  "80bca3b3-1d82-40df-acce-a70c3d8a9001": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node270",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.2.1",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "4"
                    ],
                    "ra_id": "2d35d05c-ac00-4bc9-affc-ea443dee9985",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "L’opérateur réalise des audits internes visant à évaluer :",
                    "style": "leaf",
                    "assessable": true,
                    "description": "L’opérateur réalise des audits internes visant à évaluer :",
                    "children": {
                      "2b63bf23-eb41-4b31-9308-91f3e5e950b5": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node271",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node270",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "20ad1af0-3d0f-4a1e-8dce-bbddd7009d73",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "la conformité :",
                        "style": "leaf",
                        "assessable": false,
                        "description": "la conformité :",
                        "children": {
                          "4b39a6af-ec0d-49d1-82eb-d640421d02bc": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node272",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node271",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "4"
                            ],
                            "ra_id": "2c1eb8d0-8188-48c8-adcc-a1c566c5b6b4",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "avec le présent document, du SMSI ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "avec le présent document, du SMSI ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "bb26aaee-cb7e-4815-b3c5-605f6b37c973": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node273",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node271",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "4"
                            ],
                            "ra_id": "7ea3dc4f-f262-4409-9038-faefa6af87ef",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "des systèmes d’information critiques au regard de la sûreté avec les mesures prévues dans le plan de traitement du risque.",
                            "style": "leaf",
                            "assessable": true,
                            "description": "des systèmes d’information critiques au regard de la sûreté avec les mesures prévues dans le plan de traitement du risque.",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          }
                        },
                        "resultCounts": {
                          "not_assessed": 2,
                          "to_do": 2
                        }
                      },
                      "b9480f53-1cd0-4ffb-9060-281663879fb2": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node274",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node270",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "7be022f3-39f1-4fa9-981c-fc6b3cec6004",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "la mise en œuvre efficace et la tenue à jour du SMSI.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "la mise en œuvre efficace et la tenue à jour du SMSI.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 4,
                      "to_do": 4
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 4,
                  "to_do": 4
                }
              },
              "fd42ff20-a2cb-4d4a-888f-b63c5bd6905f": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.2.2",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.2",
                "ref_id": "5.4.2.2",
                "name": "Programme d’audits",
                "implementation_groups": null,
                "ra_id": "fc60de11-f6a6-40fe-8dee-3e37723872c8",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "5.4.2.2 - Programme d’audits",
                "style": "leaf",
                "assessable": false,
                "description": null,
                "children": {
                  "73b18198-019f-4672-88bf-c837c048ee97": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node276",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.2.2",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "4"
                    ],
                    "ra_id": "1d58353c-f515-4bf5-b46a-a6afb9317943",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "L’opérateur définit un ou plusieurs programmes d’audits, prenant en compte :",
                    "style": "leaf",
                    "assessable": true,
                    "description": "L’opérateur définit un ou plusieurs programmes d’audits, prenant en compte :",
                    "children": {
                      "40d424d9-aa0a-43ff-a996-316543096199": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node277",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node276",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "e8cf497b-eae8-4a0d-a4be-afbe3bbf2d56",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "la démarche d’appréciation des risques ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "la démarche d’appréciation des risques ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "22890955-d472-4359-a2bd-f9d21517e669": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node278",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node276",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "c98fbf9b-e69b-477a-83fb-ecbaeb13db17",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "la démarche de traitement des risques ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "la démarche de traitement des risques ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "f48809b6-4bdd-44ee-a013-95a389f2af24": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node279",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node276",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "a62cd05f-0111-4798-8137-3303f9173d57",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "les résultats des audits précédents.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "les résultats des audits précédents.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 4,
                      "to_do": 4
                    }
                  },
                  "074231e6-a635-4d1e-89d2-5397c72a879f": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node280",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.2.2",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "4"
                    ],
                    "ra_id": "69bd9d9e-80a4-4b00-ad34-aa056104f9c0",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "et précise :",
                    "style": "leaf",
                    "assessable": false,
                    "description": "et précise :",
                    "children": {
                      "11050a04-b14a-489a-ad0f-68f47f9a23a3": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node281",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node280",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "f3c378c1-d144-49c8-9415-5d8c73a70054",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "la fréquence, les méthodes et les responsabilités des audits ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "la fréquence, les méthodes et les responsabilités des audits ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "232ed0fc-21fa-4ea5-994e-86dba13e05ae": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node282",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node280",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "58ffa338-01f8-403e-a5a6-2ac8b91d8c0a",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "les exigences de planification ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "les exigences de planification ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "11cd0150-1eb3-42f3-8183-b02c20260fa4": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node283",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node280",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "3d809220-2203-49ef-a9f0-5038806f2b59",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "l’élaboration des rapports.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "l’élaboration des rapports.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 3,
                      "to_do": 3
                    }
                  },
                  "5a69fcb2-7ddd-4c94-ba6d-6a4ae0b93133": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node284",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.2.2",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "4"
                    ],
                    "ra_id": "5b53db9c-f7f4-475e-aa1b-b61ae12c6f7b",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "De plus l’opérateur : ",
                    "style": "leaf",
                    "assessable": false,
                    "description": "De plus l’opérateur : ",
                    "children": {
                      "3026d78d-a28f-4407-8a03-e8b16c300cb8": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node285",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node284",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "cd4a9451-3ae5-4c5d-92cc-8a7a76442bb0",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "définit les critères d’audits et les périmètres de chaque audit ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "définit les critères d’audits et les périmètres de chaque audit ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "5aefa096-9880-4ac0-81a4-b69cdce9a5bd": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node286",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node284",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "38f93a3d-360b-4ce0-aa1b-49554a887f47",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "sélectionne des auditeurs qui assurent l’objectivité et l’impartialité du processus d’audit.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "sélectionne des auditeurs qui assurent l’objectivité et l’impartialité du processus d’audit.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 2,
                      "to_do": 2
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 9,
                  "to_do": 9
                }
              },
              "0f1a34c9-fc61-40ba-b861-3219f0f5e2b4": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.2.3",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.2",
                "ref_id": "5.4.2.3",
                "name": "Suivi du programme d’audit",
                "implementation_groups": null,
                "ra_id": "3515be77-baf3-4961-96d5-c149108987d8",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "5.4.2.3 - Suivi du programme d’audit",
                "style": "leaf",
                "assessable": false,
                "description": null,
                "children": {
                  "ce28ad14-3a48-47a3-ae6c-568a5891be94": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node288",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.2.3",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "4"
                    ],
                    "ra_id": "83585b08-5540-4757-87e0-77b767e709e5",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "L’opérateur assure le suivi du programme d’audit au sein du dispositif d’évaluation des performances.",
                    "style": "leaf",
                    "assessable": true,
                    "description": "L’opérateur assure le suivi du programme d’audit au sein du dispositif d’évaluation des performances.",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 1,
                  "to_do": 1
                }
              },
              "05a466ff-b0e2-4dce-ad4a-98e7efa5a53d": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.2.4",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.2",
                "ref_id": "5.4.2.4",
                "name": "Résultats des audits internes",
                "implementation_groups": null,
                "ra_id": "bb3a9bef-0b8e-46a1-b1fc-fb9a2a21aab4",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "5.4.2.4 - Résultats des audits internes",
                "style": "leaf",
                "assessable": false,
                "description": null,
                "children": {
                  "6bc503b6-a871-4171-93ec-c9e1283ccc9f": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node290",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.2.4",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "4"
                    ],
                    "ra_id": "d0d310b0-8e0d-48a2-bd8b-877eff887f7e",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "L’opérateur :",
                    "style": "leaf",
                    "assessable": false,
                    "description": "L’opérateur :",
                    "children": {
                      "836be458-e926-4d1d-8285-0fe94ade106c": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node291",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node290",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "4f74452e-46ed-4b55-88ae-83d7592150c3",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "produit un tableau de bord de suivi du ou des programmes d’audits internes ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "produit un tableau de bord de suivi du ou des programmes d’audits internes ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "64b82eb5-e554-4e41-bae4-a9e544ab6f49": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node292",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node290",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "8deef197-360f-4c60-90a2-ec28dac31510",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "enrichit les tableaux de bord de suivis :",
                        "style": "leaf",
                        "assessable": true,
                        "description": "enrichit les tableaux de bord de suivis :",
                        "children": {
                          "2d875060-08b5-4882-9b0d-1d6cd3a65440": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node293",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node292",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "4"
                            ],
                            "ra_id": "d1227ac5-01c9-4f8c-9de2-d061ef4e5e3d",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "des performances de sécurité ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "des performances de sécurité ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "53e9db62-ce11-40d3-9927-f728d1db3f64": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node294",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node292",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "4"
                            ],
                            "ra_id": "0c61a9a7-329b-4d0a-91af-f9ddef3f64d5",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "des non-conformités et actions correctives avec les résultats des audits internes ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "des non-conformités et actions correctives avec les résultats des audits internes ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          }
                        },
                        "resultCounts": {
                          "not_assessed": 3,
                          "to_do": 3
                        }
                      },
                      "a5dbfdb2-e011-4307-8c64-cb3e6d110662": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node295",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node290",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "577f40f1-cdf3-479a-b1a5-553aadaefb7b",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "s’assure qu’il est rendu compte des résultats des audits à la direction concernée ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "s’assure qu’il est rendu compte des résultats des audits à la direction concernée ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "1998a3ec-3867-477e-87dd-da675067fa34": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node296",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node290",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "fed9745c-665a-4af7-8579-f2f42d20b6e3",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "conserve des informations documentées comme preuves de la mise en œuvre du ou des programme(s) d’audit et des résultats d’audit.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "conserve des informations documentées comme preuves de la mise en œuvre du ou des programme(s) d’audit et des résultats d’audit.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 6,
                      "to_do": 6
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 6,
                  "to_do": 6
                }
              }
            },
            "resultCounts": {
              "not_assessed": 20,
              "to_do": 20
            }
          },
          "6d36137e-d544-4fef-9613-14cc88b719d4": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.3",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4",
            "ref_id": "5.4.3",
            "name": "Revue de direction",
            "implementation_groups": null,
            "ra_id": "0fe73dcb-ea71-4c87-8d91-af7f6f592fb2",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "5.4.3 - Revue de direction",
            "style": "leaf",
            "assessable": false,
            "description": null,
            "children": {
              "7c78dbbf-4cf2-4885-bdac-bc179aca5c3b": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.3.1",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.3",
                "ref_id": "5.4.3.1",
                "name": "Revue de direction",
                "implementation_groups": null,
                "ra_id": "a94c5b78-50eb-4ba8-8d8b-028c0a4b5a52",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "5.4.3.1 - Revue de direction",
                "style": "leaf",
                "assessable": false,
                "description": null,
                "children": {
                  "063af19a-6849-476d-801d-e8870124aa30": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node299",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.3.1",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "4"
                    ],
                    "ra_id": "6fb695f8-e3af-45a7-8fc7-57eac502181c",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "L’opérateur définit et précise :",
                    "style": "leaf",
                    "assessable": false,
                    "description": "L’opérateur définit et précise :",
                    "children": {
                      "77224f78-12d8-4cda-902a-5f40a39ac4cf": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node300",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node299",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "942be0da-15ed-4f84-9a17-f6a5aaaafe0a",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "l’organisation et le positionnement de la revue de direction ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "l’organisation et le positionnement de la revue de direction ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "50d31bb6-cb18-44e2-8b49-84468545bb9b": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node301",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node299",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "7e4dba9b-e180-43cc-8bfd-564c8dcc3c3f",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "les responsabilités des différents participants ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "les responsabilités des différents participants ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "67d22d0f-f8ab-41a3-9164-f8bdd50a9a95": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node302",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node299",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "24d1a3c0-6add-4355-a416-e414e6071944",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "la périodicité :",
                        "style": "leaf",
                        "assessable": true,
                        "description": "la périodicité :",
                        "children": {
                          "9dfd3d50-79f1-4833-bebc-a03256262d60": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node303",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node302",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "4"
                            ],
                            "ra_id": "eb2f9a59-42d8-4e38-bd9b-c04b5bf9bb24",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "au moins 1 fois entre 2 audits de l’autorité, et/ou ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "au moins 1 fois entre 2 audits de l’autorité, et/ou ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "2283b45a-490d-4d5d-a8c0-2b9f14423132": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node304",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node302",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "4"
                            ],
                            "ra_id": "ebacc5e1-5f8d-467b-9520-8fdef725c2cd",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "les événements significatifs déclenchant la revue de direction (incident, changement de contexte etc.).",
                            "style": "leaf",
                            "assessable": true,
                            "description": "les événements significatifs déclenchant la revue de direction (incident, changement de contexte etc.).",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          }
                        },
                        "resultCounts": {
                          "not_assessed": 3,
                          "to_do": 3
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 5,
                      "to_do": 5
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 5,
                  "to_do": 5
                }
              },
              "2b685ab4-f133-4629-ae16-60a91d50ceb9": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.3.2",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.3",
                "ref_id": "5.4.3.2",
                "name": "Missions de la revue de direction",
                "implementation_groups": null,
                "ra_id": "ca2e2026-7f59-407f-ad39-f3a5eaac73d9",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "5.4.3.2 - Missions de la revue de direction",
                "style": "leaf",
                "assessable": false,
                "description": null,
                "children": {
                  "aa4b2cc5-7c00-455b-a99b-c8d6c69d4c4a": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node306",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.3.2",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "13affea1-4722-447d-884f-df28feffd97a",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "Sur la base :",
                    "style": "leaf",
                    "assessable": false,
                    "description": "Sur la base :",
                    "children": {
                      "f8a177fc-7b8d-4df6-b732-b1087e38c017": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node307",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node306",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "b4449e97-91a8-40ca-974b-29c1b3ccfd85",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "des changements de contexte de l’opérateur, notamment :",
                        "style": "leaf",
                        "assessable": true,
                        "description": "des changements de contexte de l’opérateur, notamment :",
                        "children": {
                          "4c1a57ba-93c1-44f3-8833-09973071064d": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node308",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node307",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "3",
                              "4"
                            ],
                            "ra_id": "bcbf6ff3-d0d5-4a4a-8f5e-330e4949daad",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "l’évolution de la menace ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "l’évolution de la menace ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "8a8eebd6-01a3-40ae-a964-0e76a93f4763": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node309",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node307",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "3",
                              "4"
                            ],
                            "ra_id": "36d44fed-c557-4983-81e2-74e75c75c80e",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "un changement de l’organisation ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "un changement de l’organisation ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "5be576b9-4e4e-473f-afe8-57db27ffed73": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node310",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node307",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "3",
                              "4"
                            ],
                            "ra_id": "2b5985e1-cc61-4e25-9aaf-789dad5b2870",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "des changements des besoins et attentes des parties intéressées ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "des changements des besoins et attentes des parties intéressées ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "6f8ee001-2877-4d93-a55f-78ef4dc172fb": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node311",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node307",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "3",
                              "4"
                            ],
                            "ra_id": "30b2bf9e-cae9-450b-9cbe-723c9faab68a",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "une modification du domaine d’application.",
                            "style": "leaf",
                            "assessable": true,
                            "description": "une modification du domaine d’application.",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          }
                        },
                        "resultCounts": {
                          "not_assessed": 5,
                          "to_do": 5
                        }
                      },
                      "aefa6377-95e3-49d2-9018-092c8420aa53": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node312",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node306",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "47683338-d394-44da-8360-23d2a79be1ae",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "des résultats de l’appréciation des risques ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "des résultats de l’appréciation des risques ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "a8d67d45-149a-402c-a54b-3d63dc085ccb": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node313",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node306",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "268e5c31-705b-4116-91a1-398cdb87e888",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "des tableaux de bord de suivi d’avancement du plan de traitement des risques.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "des tableaux de bord de suivi d’avancement du plan de traitement des risques.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 7,
                      "to_do": 7
                    }
                  },
                  "914173b8-eb66-4fd8-a25d-f6eaa8bc26af": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node314",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.3.2",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "1ce92235-55eb-4612-bffc-b5b4153635f7",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "L’opérateur identifie et décide des :",
                    "style": "leaf",
                    "assessable": false,
                    "description": "L’opérateur identifie et décide des :",
                    "children": {
                      "2ff5410b-f025-4686-8137-8bac6d7ea582": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node315",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node314",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "25c2491e-0add-4a95-ae4d-f8cc039eb6fc",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "actions préventives à mettre en œuvre ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "actions préventives à mettre en œuvre ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "c8a327e8-4a05-4317-baef-292e87a55e0b": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node316",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node314",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "3",
                          "4"
                        ],
                        "ra_id": "1db3197c-af0e-4f96-8ba7-c4dce4a69416",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "modifications à apporter au SMSI : Organisation, besoins et attentes des parties intéressées, et du domaine d’application.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "modifications à apporter au SMSI : Organisation, besoins et attentes des parties intéressées, et du domaine d’application.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 2,
                      "to_do": 2
                    }
                  },
                  "d6acef54-7b06-408f-8e1c-754c11d6b981": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node317",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.3.2",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "4"
                    ],
                    "ra_id": "30202da8-1c9f-4734-b3db-6d38782c6227",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "Pour prendre ses décisions, l’opérateur s’appuie également sur : ",
                    "style": "leaf",
                    "assessable": false,
                    "description": "Pour prendre ses décisions, l’opérateur s’appuie également sur : ",
                    "children": {
                      "a0dc6896-9d46-4f7a-bed1-758810c56a3b": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node318",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node317",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "e3402564-8834-40b5-bd10-cf785e29b11f",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "des tableaux de bord de suivi d’avancement du plan de traitement des risques, des performances de sécurité et des actions correctives ; ",
                        "style": "leaf",
                        "assessable": true,
                        "description": "des tableaux de bord de suivi d’avancement du plan de traitement des risques, des performances de sécurité et des actions correctives ; ",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "bfeca59b-8d48-4dc4-94da-0cab4a20cb1f": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node319",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node317",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "25b8d4ae-3684-4d92-9eec-8045770555a8",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "des résultats d’audits.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "des résultats d’audits.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 2,
                      "to_do": 2
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 11,
                  "to_do": 11
                }
              },
              "fc59e41c-1868-4418-a4ed-245ecf35c6a9": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.3.3",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.3",
                "ref_id": "5.4.3.3",
                "name": "Conclusions de la revue de direction",
                "implementation_groups": null,
                "ra_id": "5f4877cc-480b-4ba1-90d9-2405d897f012",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "5.4.3.3 - Conclusions de la revue de direction",
                "style": "leaf",
                "assessable": false,
                "description": null,
                "children": {
                  "590fc5ee-8a17-440b-8677-7f43e7d80266": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node321",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.3.3",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "3",
                      "4"
                    ],
                    "ra_id": "853e0a17-fde0-43bb-bc05-f45d456266e7",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "L’opérateur conserve des informations documentées comme preuves des conclusions des revues de direction.",
                    "style": "leaf",
                    "assessable": true,
                    "description": "L’opérateur conserve des informations documentées comme preuves des conclusions des revues de direction.",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 1,
                  "to_do": 1
                }
              }
            },
            "resultCounts": {
              "not_assessed": 17,
              "to_do": 17
            }
          },
          "c306b57c-e642-40b7-9b62-7930ed9c5862": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.4",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4",
            "ref_id": "5.4.4",
            "name": "Réaction aux non-conformités",
            "implementation_groups": null,
            "ra_id": "6add11ab-ae3c-4159-bd68-5ee22a18c8e0",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "5.4.4 - Réaction aux non-conformités",
            "style": "leaf",
            "assessable": false,
            "description": null,
            "children": {
              "e10fc081-58dc-468b-b52c-c34882e3c7f9": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.4.1",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.4",
                "ref_id": "5.4.4.1",
                "name": "Sources des non-conformités",
                "implementation_groups": null,
                "ra_id": "b4250866-e287-4b8d-8a1b-2f6f4b5afb9f",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "5.4.4.1 - Sources des non-conformités",
                "style": "leaf",
                "assessable": false,
                "description": null,
                "children": {
                  "832bfc02-e600-41bb-b099-dcb25b5c2f38": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node324",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.4.1",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "1",
                      "2",
                      "3",
                      "4"
                    ],
                    "ra_id": "77c22e1e-48a6-4cd5-9e99-73b2a30ab0a0",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "L’opérateur réagit aux non-conformités notifiées par les autorités compétentes.",
                    "style": "leaf",
                    "assessable": true,
                    "description": "L’opérateur réagit aux non-conformités notifiées par les autorités compétentes.",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  },
                  "c5eb7560-222b-4395-a81e-cd79ef1f55b0": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node325",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.4.1",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "4"
                    ],
                    "ra_id": "c6d8c6d6-b51f-4193-bb9c-842bb3fdf0a5",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "L’opérateur réagit aux non-conformités :",
                    "style": "leaf",
                    "assessable": false,
                    "description": "L’opérateur réagit aux non-conformités :",
                    "children": {
                      "c3837f66-c038-4bdc-8255-08d0ab8d902e": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node326",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node325",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "706ef0e2-74ba-40e4-b328-c740fa8b3f28",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "identifiées lors :",
                        "style": "leaf",
                        "assessable": false,
                        "description": "identifiées lors :",
                        "children": {
                          "19800616-80b2-4589-9c8a-e235926b11bc": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node327",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node326",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "4"
                            ],
                            "ra_id": "c795b2f5-ed8d-4695-87c2-2d11f7f06562",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "de l’évaluation des performances ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "de l’évaluation des performances ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "c93aa0d2-3213-40c3-8327-5c2e48dfeb29": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node328",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node326",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "4"
                            ],
                            "ra_id": "0d77fdef-54bb-46c0-81dc-e21ca09f098e",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "des audits internes ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "des audits internes ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "dd145d25-707c-455b-b71b-4d2a3d6ef8d5": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node329",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node326",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "4"
                            ],
                            "ra_id": "79487b96-a61b-4eaf-8713-10027b44ce6a",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "de la gestion des incidents,",
                            "style": "leaf",
                            "assessable": true,
                            "description": "de la gestion des incidents,",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          }
                        },
                        "resultCounts": {
                          "not_assessed": 3,
                          "to_do": 3
                        }
                      },
                      "9a1218bd-e7a1-4a91-9fa7-639267444145": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node330",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node325",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "103b5a3a-7a8e-4c10-b659-a5c8d636be22",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "notifiées par :",
                        "style": "leaf",
                        "assessable": false,
                        "description": "notifiées par :",
                        "children": {
                          "60e29c95-fb8e-4a66-a5b1-a01c51019952": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node331",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node330",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "4"
                            ],
                            "ra_id": "a1e4c0de-aff0-436f-b84a-826f5fbeae7a",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "ses parties intéressées, en particulier les clients  et les partenaires (fournisseurs, sous-traitants, etc.) ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "ses parties intéressées, en particulier les clients  et les partenaires (fournisseurs, sous-traitants, etc.) ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "5c08226c-792c-40f0-9e68-1eb1d32e2fe4": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node332",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node330",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "4"
                            ],
                            "ra_id": "7be94850-8b32-4d1e-a47d-621cb61cae38",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "l’autorité compétente dans le cadre de sa surveillance, la DSAC.",
                            "style": "leaf",
                            "assessable": true,
                            "description": "l’autorité compétente dans le cadre de sa surveillance, la DSAC.",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          }
                        },
                        "resultCounts": {
                          "not_assessed": 2,
                          "to_do": 2
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 5,
                      "to_do": 5
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 6,
                  "to_do": 6
                }
              },
              "79781350-19b4-47a7-978e-66eeb3d0a0ce": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.4.2",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.4",
                "ref_id": "5.4.4.2",
                "name": "Traitement des non-conformités",
                "implementation_groups": null,
                "ra_id": "ff247ed6-870b-4d43-9eab-af887b113e0e",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "5.4.4.2 - Traitement des non-conformités",
                "style": "leaf",
                "assessable": false,
                "description": null,
                "children": {
                  "6a8f680f-a549-43d5-b65f-9c1a7e385969": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node334",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.4.2",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "4"
                    ],
                    "ra_id": "df2d6504-7318-4ffc-bb7b-0b236e17c35b",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "Lorsqu’une non-conformité est détectée, l’opérateur en :",
                    "style": "leaf",
                    "assessable": false,
                    "description": "Lorsqu’une non-conformité est détectée, l’opérateur en :",
                    "children": {
                      "7d2f89d2-8f6c-4e3b-bd98-e7153fae67e2": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node335",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node334",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "8937fff7-572a-41c3-8e19-dbd1899aecf1",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "traite les conséquences ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "traite les conséquences ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "12bac073-6cf9-4235-92bd-6a415cefd99d": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node336",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node334",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "c6e565a0-f454-4025-b7d9-6ff6e51405b2",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "identifie :",
                        "style": "leaf",
                        "assessable": false,
                        "description": "identifie :",
                        "children": {
                          "2a1ac532-89b1-417d-abdd-d4dc40497c53": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node337",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node336",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "4"
                            ],
                            "ra_id": "fd900b0a-c8a1-4e7f-8434-1f4db7f0accf",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "la ou les causes ;",
                            "style": "leaf",
                            "assessable": true,
                            "description": "la ou les causes ;",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          },
                          "a2952caf-9504-41ca-b8f9-c5df0033dbf6": {
                            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node338",
                            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node336",
                            "ref_id": null,
                            "name": null,
                            "implementation_groups": [
                              "4"
                            ],
                            "ra_id": "b7cdfe87-bfa9-4aa8-aa0f-01bb6ab6cc6e",
                            "status": "to_do",
                            "result": "not_assessed",
                            "is_scored": false,
                            "score": null,
                            "max_score": 100,
                            "mapping_inference": {},
                            "status_display": "To do",
                            "status_i18n": "toDo",
                            "result_i18n": "notAssessed",
                            "node_content": "si des non-conformités similaires existent ou pourraient se produire.",
                            "style": "leaf",
                            "assessable": true,
                            "description": "si des non-conformités similaires existent ou pourraient se produire.",
                            "children": {},
                            "resultCounts": {
                              "not_assessed": 1,
                              "to_do": 1
                            }
                          }
                        },
                        "resultCounts": {
                          "not_assessed": 2,
                          "to_do": 2
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 3,
                      "to_do": 3
                    }
                  },
                  "ff60d658-4ab5-4203-b482-a1b17ff1a3de": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node339",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.4.2",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "4"
                    ],
                    "ra_id": "1ddef802-bbd9-4bec-b236-984b57318dba",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "Sur la base de cette analyse, l’opérateur :",
                    "style": "leaf",
                    "assessable": false,
                    "description": "Sur la base de cette analyse, l’opérateur :",
                    "children": {
                      "293b3f56-04a4-4f6f-bb91-bfb5f86aebf6": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node340",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node339",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "394ea69c-9c9a-403e-995d-636617704d84",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "détermine l’action corrective associée comme par exemple :\n- aucune action ;\n- un ajout, une suppression ou une modification d’une mesure de traitement du risque ;\n- une modification du système de management de la sécurité de l’information.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "détermine l’action corrective associée comme par exemple :\n- aucune action ;\n- un ajout, une suppression ou une modification d’une mesure de traitement du risque ;\n- une modification du système de management de la sécurité de l’information.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "1c3fd1cf-b7f4-4cc1-ad4c-37f4899add85": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node341",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node339",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "134bcecf-2a94-402e-b714-0391cfa0b2ad",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "planifie sa mise en œuvre ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "planifie sa mise en œuvre ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "6a5778a7-e17b-45ab-be59-dfca0743bb87": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node342",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node339",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "cbf4be21-ebfa-45a6-a5e7-63eb59e8855a",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "évalue son efficacité.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "évalue son efficacité.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 3,
                      "to_do": 3
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 6,
                  "to_do": 6
                }
              },
              "e54434ca-cd38-4fce-8f5a-ccedf4b89027": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.4.3",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.4",
                "ref_id": "5.4.4.3",
                "name": "Suivi des non-conformités",
                "implementation_groups": null,
                "ra_id": "64a174bf-2041-440a-a713-d75d391da287",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "5.4.4.3 - Suivi des non-conformités",
                "style": "leaf",
                "assessable": false,
                "description": null,
                "children": {
                  "84411b64-273f-4fa9-9f3c-12740eae97cf": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node344",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.4.3",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "4"
                    ],
                    "ra_id": "01ba6d2f-9c5a-4752-b762-6f3155b86e14",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "L’opérateur assure le suivi des non-conformités au sein du dispositif d’évaluation des performances et lors des revues de direction.",
                    "style": "leaf",
                    "assessable": true,
                    "description": "L’opérateur assure le suivi des non-conformités au sein du dispositif d’évaluation des performances et lors des revues de direction.",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 1,
                  "to_do": 1
                }
              },
              "52bd27c2-5c6c-4a09-807c-118ab080239c": {
                "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.4.4",
                "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.4",
                "ref_id": "5.4.4.4",
                "name": "Résultat de la réaction aux non-conformités",
                "implementation_groups": null,
                "ra_id": "05f20e0d-701d-400c-86b3-9d2fae2110ea",
                "status": "to_do",
                "result": "not_assessed",
                "is_scored": false,
                "score": null,
                "max_score": 100,
                "mapping_inference": {},
                "status_display": "To do",
                "status_i18n": "toDo",
                "result_i18n": "notAssessed",
                "node_content": "5.4.4.4 - Résultat de la réaction aux non-conformités",
                "style": "leaf",
                "assessable": false,
                "description": null,
                "children": {
                  "5ee238a5-f9ac-4a49-abca-cf41bcd028c8": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node346",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.4.4",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "4"
                    ],
                    "ra_id": "5994bd30-722d-4c14-933e-0193cab064b3",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "L’opérateur produit un tableau de bord de suivi des non-conformités et actions correctives qui précise :",
                    "style": "leaf",
                    "assessable": true,
                    "description": "L’opérateur produit un tableau de bord de suivi des non-conformités et actions correctives qui précise :",
                    "children": {
                      "1bde64d1-40cc-492f-913c-883fb70c556d": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node347",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node346",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "ada8beef-5482-4cae-8e52-1767016f2482",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "la non-conformité et l’action corrective associée ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "la non-conformité et l’action corrective associée ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "df9e3d1a-85c9-4db5-8fe9-f3b76decab07": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node348",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node346",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "adce5b87-c78f-4917-96b2-6ac41ee884e5",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "le statut de mise en œuvre et les délais ;",
                        "style": "leaf",
                        "assessable": true,
                        "description": "le statut de mise en œuvre et les délais ;",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      },
                      "236be36b-dffd-4150-98ec-5b4ce56ff25c": {
                        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node349",
                        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node346",
                        "ref_id": null,
                        "name": null,
                        "implementation_groups": [
                          "4"
                        ],
                        "ra_id": "560db398-8f0e-49a3-b21a-1504c1c086af",
                        "status": "to_do",
                        "result": "not_assessed",
                        "is_scored": false,
                        "score": null,
                        "max_score": 100,
                        "mapping_inference": {},
                        "status_display": "To do",
                        "status_i18n": "toDo",
                        "result_i18n": "notAssessed",
                        "node_content": "l’évaluation de son efficacité.",
                        "style": "leaf",
                        "assessable": true,
                        "description": "l’évaluation de son efficacité.",
                        "children": {},
                        "resultCounts": {
                          "not_assessed": 1,
                          "to_do": 1
                        }
                      }
                    },
                    "resultCounts": {
                      "not_assessed": 4,
                      "to_do": 4
                    }
                  },
                  "4d799c99-f999-4513-9024-2da225e877c9": {
                    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node350",
                    "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:5.4.4.4",
                    "ref_id": null,
                    "name": null,
                    "implementation_groups": [
                      "4"
                    ],
                    "ra_id": "6b701b84-de55-4a4e-a3b0-e8b1177636ab",
                    "status": "to_do",
                    "result": "not_assessed",
                    "is_scored": false,
                    "score": null,
                    "max_score": 100,
                    "mapping_inference": {},
                    "status_display": "To do",
                    "status_i18n": "toDo",
                    "result_i18n": "notAssessed",
                    "node_content": "L’opérateur conserve des informations documentées comme preuves des réactions à une non-conformité.",
                    "style": "leaf",
                    "assessable": true,
                    "description": "L’opérateur conserve des informations documentées comme preuves des réactions à une non-conformité.",
                    "children": {},
                    "resultCounts": {
                      "not_assessed": 1,
                      "to_do": 1
                    }
                  }
                },
                "resultCounts": {
                  "not_assessed": 5,
                  "to_do": 5
                }
              }
            },
            "resultCounts": {
              "not_assessed": 18,
              "to_do": 18
            }
          }
        },
        "resultCounts": {
          "not_assessed": 72,
          "to_do": 72
        }
      }
    },
    "resultCounts": {
      "not_assessed": 129,
      "to_do": 129
    }
  },
  "feb2620e-a12f-49d0-9675-f93b0c671230": {
    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:6",
    "parent_urn": null,
    "ref_id": "6",
    "name": "Cas particuliers des OIV et des OSE",
    "implementation_groups": null,
    "ra_id": "29b65648-8a99-4e8b-8a4c-abf479b5bf94",
    "status": "to_do",
    "result": "not_assessed",
    "is_scored": false,
    "score": null,
    "max_score": 100,
    "mapping_inference": {},
    "status_display": "To do",
    "status_i18n": "toDo",
    "result_i18n": "notAssessed",
    "node_content": "6 - Cas particuliers des OIV et des OSE",
    "style": "node",
    "assessable": false,
    "description": null,
    "children": {
      "77e8c00c-c6c0-48b9-b541-4b1484ec63e4": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node352",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:6",
        "ref_id": null,
        "name": null,
        "implementation_groups": null,
        "ra_id": "be2c34a7-5c80-4866-aa74-75a51b2fba5c",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "Concernant le règlement (UE) n°2015/1998 [1] les OIV et OSE peuvent faire valoir la mesure d’équivalence prévue par ledit règlement mais uniquement pour les données et systèmes critiques relevant de la sûreté de l’aviation civile qui sont également :",
        "style": "leaf",
        "assessable": false,
        "description": "Concernant le règlement (UE) n°2015/1998 [1] les OIV et OSE peuvent faire valoir la mesure d’équivalence prévue par ledit règlement mais uniquement pour les données et systèmes critiques relevant de la sûreté de l’aviation civile qui sont également :",
        "children": {
          "dbc6312d-d604-4677-8242-74267bdb4e14": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node353",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node352",
            "ref_id": null,
            "name": null,
            "implementation_groups": null,
            "ra_id": "6266188e-1d89-4a19-b1df-c250a9616c0f",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "des systèmes d'information d'importance vitale (SIIV) ou  tels que définis par le code de la défense ;",
            "style": "leaf",
            "assessable": false,
            "description": "des systèmes d'information d'importance vitale (SIIV) ou  tels que définis par le code de la défense ;",
            "children": {},
            "resultCounts": {}
          },
          "49116838-bb78-4ece-9fb5-e10ae3e8b0e7": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node354",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node352",
            "ref_id": null,
            "name": null,
            "implementation_groups": null,
            "ra_id": "6de58d35-dd6a-45e4-8e41-ad4ed911e668",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "des réseaux et systèmes d'information essentiels (SIE) tels que définis par la directive européenne de 2016 dite « NIS ».",
            "style": "leaf",
            "assessable": false,
            "description": "des réseaux et systèmes d'information essentiels (SIE) tels que définis par la directive européenne de 2016 dite « NIS ».",
            "children": {},
            "resultCounts": {}
          }
        },
        "resultCounts": {}
      },
      "cccea00e-85dc-4751-a5d1-a859ba88f818": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node355",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:6",
        "ref_id": null,
        "name": null,
        "implementation_groups": null,
        "ra_id": "a3d5d473-ace9-42e6-9e36-86b14b25b96b",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "Cependant cette équivalence ne s’applique pas pour les exigences règlementaires relatives à la vérification des antécédents. En effet, ils doivent s’y soumettre au même titre que les autres opérateurs.",
        "style": "leaf",
        "assessable": false,
        "description": "Cependant cette équivalence ne s’applique pas pour les exigences règlementaires relatives à la vérification des antécédents. En effet, ils doivent s’y soumettre au même titre que les autres opérateurs.",
        "children": {},
        "resultCounts": {}
      },
      "39b67db7-e259-4c22-9822-b0ed586cfd16": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node356",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:6",
        "ref_id": null,
        "name": null,
        "implementation_groups": null,
        "ra_id": "2507b487-958e-40c0-bdb7-053aca47f2e9",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "Concernant le futur règlement (UE) Part IS [2], les OIV et les OSE ayant déjà mené des travaux en matière de sécurité des systèmes d’information dans le cadre des dispositifs LPM et NIS, peuvent s’appuyer dessus pour la mise en œuvre du SMSI, à condition d’avoir pris en considération les enjeux en matière de sécurité de l’aviation civile dans leurs démarches.",
        "style": "leaf",
        "assessable": false,
        "description": "Concernant le futur règlement (UE) Part IS [2], les OIV et les OSE ayant déjà mené des travaux en matière de sécurité des systèmes d’information dans le cadre des dispositifs LPM et NIS, peuvent s’appuyer dessus pour la mise en œuvre du SMSI, à condition d’avoir pris en considération les enjeux en matière de sécurité de l’aviation civile dans leurs démarches.",
        "children": {},
        "resultCounts": {}
      },
      "1a00e75a-6478-46ee-8d90-c89d89a0de64": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node357",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:6",
        "ref_id": null,
        "name": null,
        "implementation_groups": null,
        "ra_id": "fdab08c0-cf6f-451a-b1be-632e6fc05257",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "Concrètement, les OIV et les OSE peuvent s’appuyer sur",
        "style": "leaf",
        "assessable": false,
        "description": "Concrètement, les OIV et les OSE peuvent s’appuyer sur",
        "children": {
          "1a0346cd-66b3-44ff-80c9-c6ec96ea4d4d": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node358",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node357",
            "ref_id": null,
            "name": null,
            "implementation_groups": null,
            "ra_id": "72c0a67b-bc8b-4f1e-8217-2e93472d0b7e",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "leur PSSI pour la définition du SMSI  et l’évaluation des performances ;",
            "style": "leaf",
            "assessable": false,
            "description": "leur PSSI pour la définition du SMSI  et l’évaluation des performances ;",
            "children": {},
            "resultCounts": {}
          },
          "4cc692ea-1269-4cde-9ad0-49065ea63dac": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node359",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node357",
            "ref_id": null,
            "name": null,
            "implementation_groups": null,
            "ra_id": "c342902b-3886-4a9a-8e68-98ffd3f65327",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "leur analyse d’impacts ou leur démarche globale d’analyse de risques pour l’appréciation des risques ;",
            "style": "leaf",
            "assessable": false,
            "description": "leur analyse d’impacts ou leur démarche globale d’analyse de risques pour l’appréciation des risques ;",
            "children": {},
            "resultCounts": {}
          },
          "fa97230f-9807-4d6c-8537-c4e76cfb8fe3": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node360",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node357",
            "ref_id": null,
            "name": null,
            "implementation_groups": null,
            "ra_id": "4bdfa2bb-07d6-4d9a-9f28-16cab14d8553",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "les mesures de sécurité des systèmes d’information déjà mises en œuvre pour le traitement du risque. Ils n’ont pas obligation d’appliquer des mesures complémentaires ;",
            "style": "leaf",
            "assessable": false,
            "description": "les mesures de sécurité des systèmes d’information déjà mises en œuvre pour le traitement du risque. Ils n’ont pas obligation d’appliquer des mesures complémentaires ;",
            "children": {},
            "resultCounts": {}
          },
          "0e7b6203-1658-4cfc-96e0-361857b5484b": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node361",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node357",
            "ref_id": null,
            "name": null,
            "implementation_groups": null,
            "ra_id": "52714941-e53f-46d6-9321-692544b8bff7",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "leurs audits prévus dans le cadre de la LPM et de la NIS pour l’évaluation de leurs performances.",
            "style": "leaf",
            "assessable": false,
            "description": "leurs audits prévus dans le cadre de la LPM et de la NIS pour l’évaluation de leurs performances.",
            "children": {},
            "resultCounts": {}
          }
        },
        "resultCounts": {}
      }
    },
    "resultCounts": {}
  },
  "a42f6c64-8fee-4c7e-8dd8-62c80cdc6173": {
    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:annexe-1",
    "parent_urn": null,
    "ref_id": "Annexe 1",
    "name": "Mesures de sécurité des systèmes d’information",
    "implementation_groups": null,
    "ra_id": "0bd20ab8-823e-478d-8403-33eaf5762b35",
    "status": "to_do",
    "result": "not_assessed",
    "is_scored": false,
    "score": null,
    "max_score": 100,
    "mapping_inference": {},
    "status_display": "To do",
    "status_i18n": "toDo",
    "result_i18n": "notAssessed",
    "node_content": "Annexe 1 - Mesures de sécurité des systèmes d’information",
    "style": "node",
    "assessable": false,
    "description": null,
    "children": {
      "813f5e61-6aeb-4a20-b78c-179bb16f5a86": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node363",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:annexe-1",
        "ref_id": null,
        "name": null,
        "implementation_groups": null,
        "ra_id": "e8b5fc94-b30e-430f-aaf3-09aecb62b93e",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "Le tableau ci-dessous présente les mesures de sécurité des systèmes d’information à considérer pour l’élaboration du plan d’actions ou du plan de traitement des risques. Elles sont extraites du Guide d’hygiène informatique publié par l’ANSSI et constituent le socle minimal de sécurité des systèmes d’information. Deux niveaux d’implémentation y sont identifiés :\n- Standard pour les niveaux de conformité 1 et 2 ;\n- Renforcé pour les niveaux de conformité 3 et plus.",
        "style": "leaf",
        "assessable": false,
        "description": "Le tableau ci-dessous présente les mesures de sécurité des systèmes d’information à considérer pour l’élaboration du plan d’actions ou du plan de traitement des risques. Elles sont extraites du Guide d’hygiène informatique publié par l’ANSSI et constituent le socle minimal de sécurité des systèmes d’information. Deux niveaux d’implémentation y sont identifiés :\n- Standard pour les niveaux de conformité 1 et 2 ;\n- Renforcé pour les niveaux de conformité 3 et plus.",
        "children": {},
        "resultCounts": {}
      },
      "ade603b1-679e-4587-bd74-e1152f97d901": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node364",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:annexe-1",
        "ref_id": null,
        "name": null,
        "implementation_groups": null,
        "ra_id": "6cb332cd-282d-49a3-ba80-f0be9a339d21",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "Le guide ne spécifie pas comment les mesures doivent être mises en œuvre, car cela dépend de chaque opérateur, mais fait référence à d’autres guides et référentiels de l’ANSSI qui apportent des indications.",
        "style": "leaf",
        "assessable": false,
        "description": "Le guide ne spécifie pas comment les mesures doivent être mises en œuvre, car cela dépend de chaque opérateur, mais fait référence à d’autres guides et référentiels de l’ANSSI qui apportent des indications.",
        "children": {},
        "resultCounts": {}
      },
      "24e78b59-49af-4914-8799-7c488d5c0851": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node365",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:annexe-1",
        "ref_id": null,
        "name": null,
        "implementation_groups": null,
        "ra_id": "d39fe9f3-792f-4fd7-b3b6-a91ec41e1c90",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "A noter que certaines mesures ne sont pas pertinentes dans le domaine du transport aérien, elles ont été supprimées. D’autres mesures, quant à elles, relèvent de l’organisation de la sécurité des systèmes d’information ou de la gestion du risque et sont donc explicitement citées dans les chapitres du document traitant ces sujets. Une référence au dit chapitre est alors faite.",
        "style": "leaf",
        "assessable": false,
        "description": "A noter que certaines mesures ne sont pas pertinentes dans le domaine du transport aérien, elles ont été supprimées. D’autres mesures, quant à elles, relèvent de l’organisation de la sécurité des systèmes d’information ou de la gestion du risque et sont donc explicitement citées dans les chapitres du document traitant ces sujets. Une référence au dit chapitre est alors faite.",
        "children": {},
        "resultCounts": {}
      },
      "92c4fe36-036b-4017-9ed1-3ea2d0841ba1": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:annexe-1",
        "ref_id": null,
        "name": "Mesures de sécurité des systèmes d’information",
        "implementation_groups": null,
        "ra_id": "ab05aaec-ea3a-4a24-ab26-c13f1792055f",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "Mesures de sécurité des systèmes d’information",
        "style": "leaf",
        "assessable": false,
        "description": null,
        "children": {
          "454ad3d9-b33a-4b9c-a2f3-eb347f33fd01": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m1",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M1",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "e39219ce-4ff0-4969-bc78-49cc1ae0b53c",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M1: Former les équipes opérationnelles à la sécurité des systèmes d’information",
            "style": "leaf",
            "assessable": true,
            "description": "Former les équipes opérationnelles à la sécurité des systèmes d’information",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "b5af25a0-64e7-45fa-9055-a10991079f51": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m2",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M2",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "4237ae95-aafb-460a-bf3c-8668e1224ee3",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M2: Sensibiliser les utilisateurs aux bonnes pratiques élémentaires de sécurité informatique",
            "style": "leaf",
            "assessable": true,
            "description": "Sensibiliser les utilisateurs aux bonnes pratiques élémentaires de sécurité informatique",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "7e860bf5-2c13-4b8f-a558-04cc176ee1af": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m3",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M3",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "76fe44f4-92b9-43cd-bb26-9c3a0629bc43",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M3: Maîtriser les risques de l’infogérance",
            "style": "leaf",
            "assessable": true,
            "description": "Maîtriser les risques de l’infogérance",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "9c15f4d5-8770-4891-9d0f-89d6396d30f1": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m4",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M4",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "7a2ca1bc-77c3-491a-9de7-4e55a0c2c375",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M4: Identifier les informations et serveurs les plus sensibles et maintenir un schéma du réseau",
            "style": "leaf",
            "assessable": true,
            "description": "Identifier les informations et serveurs les plus sensibles et maintenir un schéma du réseau",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "13804877-c1f4-4a1e-b4e2-d20115306dcb": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m5",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M5",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "1a5f18f9-dc49-4fd8-a426-ba642414dbd2",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M5: Disposer d’un inventaire exhaustif des comptes privilégiés et le maintenir à jour",
            "style": "leaf",
            "assessable": true,
            "description": "Disposer d’un inventaire exhaustif des comptes privilégiés et le maintenir à jour",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "5101334c-b6f3-4367-8a3a-f68ad930ad38": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m6",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M6",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "9c653f41-a189-4662-a948-245e83b1eac8",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M6: Organiser les procédures d’arrivée, de départ et de changement de fonction des utilisateurs",
            "style": "leaf",
            "assessable": true,
            "description": "Organiser les procédures d’arrivée, de départ et de changement de fonction des utilisateurs",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "307c94eb-7c75-49a6-90d2-7abc3e29cc2d": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m7",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M7",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "702c6ac5-de0f-4eab-bc88-c68fd32cfcaa",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M7: Autoriser la connexion au réseau de l’entité aux seuls équipements maîtrisés",
            "style": "leaf",
            "assessable": true,
            "description": "Autoriser la connexion au réseau de l’entité aux seuls équipements maîtrisés",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "99530762-e9ca-4a00-8cd9-844113d16a91": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m8",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M8",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "1521dd5a-7a57-420d-9646-3b1d8c9defb0",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M8: Identifier nommément chaque personne accédant au système et distinguer les rôles utilisateurs/administrateurs",
            "style": "leaf",
            "assessable": true,
            "description": "Identifier nommément chaque personne accédant au système et distinguer les rôles utilisateurs/administrateurs",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "f21c41dd-a8e8-4206-a0d0-8efabb10127f": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m9",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M9",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "bbeea8dd-ff09-4046-8505-fc2819fc9ae1",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M9: Attribuer les bons droits sur les ressources sensibles du système d’information",
            "style": "leaf",
            "assessable": true,
            "description": "Attribuer les bons droits sur les ressources sensibles du système d’information",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "44fd97b6-36b7-4de8-a037-3bed9742779b": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m10",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M10",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "110a6113-006c-470c-889f-b9cb289c220c",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M10: Définir et vérifier des règles de choix et de dimensionnement des mots de passe",
            "style": "leaf",
            "assessable": true,
            "description": "Définir et vérifier des règles de choix et de dimensionnement des mots de passe",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "2068d104-6244-4506-97b2-9d60b74db591": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m11",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M11",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "7233e7d8-5ea4-461e-b034-05ade5500e9f",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M11: Protéger les mots de passe stockés sur les systèmes",
            "style": "leaf",
            "assessable": true,
            "description": "Protéger les mots de passe stockés sur les systèmes",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "98d4d8fc-f22e-4fdb-b156-49896a8adfe5": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m12",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M12",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "c60f625d-867d-4961-bd06-96ee00aac997",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M12: Changer les éléments d’authentification par défaut sur les équipements et services",
            "style": "leaf",
            "assessable": true,
            "description": "Changer les éléments d’authentification par défaut sur les équipements et services",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "9c23aee4-1f5e-4ab7-9d40-48ee95913bcb": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m13",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M13",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "6a6f3c6b-7f9a-49e7-8d31-3e1d459fb4b0",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M13: Privilégier lorsque c’est possible une authentification forte",
            "style": "leaf",
            "assessable": true,
            "description": "Privilégier lorsque c’est possible une authentification forte",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "1f3ea636-82b9-4be5-9dc8-486229e08836": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m14",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M14",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "2c70e167-66c5-4078-a8f1-4fb5a0cbf864",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M14: Mettre en place un niveau de sécurité minimal sur l’ensemble du parc informatique",
            "style": "leaf",
            "assessable": true,
            "description": "Mettre en place un niveau de sécurité minimal sur l’ensemble du parc informatique",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "b318d14e-0771-452d-8e83-7119903b3d94": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m15",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M15",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "8a44bdee-a23c-441d-b6cf-c569adbab727",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M15: Se protéger des menaces relatives à l’utilisation de supports amovibles",
            "style": "leaf",
            "assessable": true,
            "description": "Se protéger des menaces relatives à l’utilisation de supports amovibles",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "6ecd66d2-e159-4aaa-a2a4-0d68b49229ed": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m16",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M16",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "1f7f2168-6e7e-48e8-ad71-c2e9c97357ce",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M16: Utiliser un outil de gestion centralisée afin d’homogénéiser les politiques de sécurité",
            "style": "leaf",
            "assessable": true,
            "description": "Utiliser un outil de gestion centralisée afin d’homogénéiser les politiques de sécurité",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "3584b7c4-ed5f-4e51-a4f9-7ab81f88633c": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m17",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M17",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "e3896331-18e4-40c6-8c42-792725d94319",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M17: Activer et configurer le pare-feu local des postes de travail",
            "style": "leaf",
            "assessable": true,
            "description": "Activer et configurer le pare-feu local des postes de travail",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "3e84bc90-e0d3-4cf7-9efe-71c66de76347": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m18",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M18",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "fa6fcbd8-713f-427c-a407-605afba5d942",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M18: Chiffrer les données sensibles transmises par voie Internet",
            "style": "leaf",
            "assessable": true,
            "description": "Chiffrer les données sensibles transmises par voie Internet",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "7f81bafe-d13d-450f-94cb-96233546af84": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m19",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M19",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "4dd51dfa-14ea-42b0-b91c-afeef2eebd7b",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M19: Segmenter le réseau et mettre en place un cloisonnement entre ces zones",
            "style": "leaf",
            "assessable": true,
            "description": "Segmenter le réseau et mettre en place un cloisonnement entre ces zones",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "2a36faf5-fcc9-443c-974e-627a5c92cb3c": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m20",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M20",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "ac3e6ae4-6bda-476b-9fc3-e71ff4e27953",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M20: S’assurer de la sécurité des réseaux d’accès Wi-Fi et de la séparation des usages",
            "style": "leaf",
            "assessable": true,
            "description": "S’assurer de la sécurité des réseaux d’accès Wi-Fi et de la séparation des usages",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "c6614f59-31e8-497b-a607-ae8fc7d15f42": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m21",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M21",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "5456de11-b248-4641-8b48-8cf939e64c31",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M21: Utiliser des protocoles sécurisés dès qu’ils existent",
            "style": "leaf",
            "assessable": true,
            "description": "Utiliser des protocoles sécurisés dès qu’ils existent",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "5f68e065-01cb-4934-be92-c18d720bd531": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m22",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M22",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "01cd6733-ae4a-4d2d-a1d3-115be7a9d389",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M22: Mettre en place une passerelle d’accès sécurisé à Internet",
            "style": "leaf",
            "assessable": true,
            "description": "Mettre en place une passerelle d’accès sécurisé à Internet",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "391223ba-a374-421d-9df2-b11a49211029": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m23",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M23",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "3e59a78f-5281-4dcc-9e9c-3511c5c6a1ce",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M23: Cloisonner les services visibles depuis Internet du reste du système d’information",
            "style": "leaf",
            "assessable": true,
            "description": "Cloisonner les services visibles depuis Internet du reste du système d’information",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "4846173c-3fe5-498f-9431-eece04a3c8d1": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m25",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M25",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "7f0b6c09-3a3a-4a58-9e25-e15df8433374",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M25: Sécuriser les interconnexions réseau dédiées avec les partenaires",
            "style": "leaf",
            "assessable": true,
            "description": "Sécuriser les interconnexions réseau dédiées avec les partenaires",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "489ff364-ec24-49dd-9e35-325ca284a143": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m26",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M26",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "97f21cfb-a7ae-4df0-85c5-b73daae052b9",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M26: Contrôler et protéger l’accès aux salles serveurs et aux locaux techniques",
            "style": "leaf",
            "assessable": true,
            "description": "Contrôler et protéger l’accès aux salles serveurs et aux locaux techniques",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "46e980ee-1e70-47b5-8a3d-a2cbc0f97d6d": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m27",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M27",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "fb6fc964-fe08-4c47-91cf-e56c6079d86d",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M27: Interdire l’accès à Internet depuis les postes ou serveurs utilisés pour l’administration du système",
            "style": "leaf",
            "assessable": true,
            "description": "Interdire l’accès à Internet depuis les postes ou serveurs utilisés pour l’administration du système",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "b9497391-f4db-4402-ac6c-278004cbd4bf": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m28",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M28",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "5ee14e1a-bbc4-42dd-92ac-0bb493169153",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M28: Utiliser un réseau dédié et cloisonné pour l’administration du système d’information",
            "style": "leaf",
            "assessable": true,
            "description": "Utiliser un réseau dédié et cloisonné pour l’administration du système d’information",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "e343d89f-e5e6-47a5-a14f-1f0619bae743": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m29",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M29",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "578ff8f2-c00f-4168-9c5f-359cb900ff21",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M29: Limiter au strict besoin opérationnel les droits d’administration sur les postes de travail",
            "style": "leaf",
            "assessable": true,
            "description": "Limiter au strict besoin opérationnel les droits d’administration sur les postes de travail",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "feef61fb-a343-4026-90c5-6163d21af7fb": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m30",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M30",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "9cc32c23-4dc6-4c2a-b039-ff5c5d20b2e4",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M30: Prendre des mesures de sécurisation physique des terminaux nomades",
            "style": "leaf",
            "assessable": true,
            "description": "Prendre des mesures de sécurisation physique des terminaux nomades",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "962ec807-a694-4b10-8840-53e0bd89492c": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m31",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M31",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "9db2dda4-cd84-4ddc-93d4-d08d52cd26f4",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M31: Chiffrer les données sensibles, en particulier sur le matériel potentiellement perdable",
            "style": "leaf",
            "assessable": true,
            "description": "Chiffrer les données sensibles, en particulier sur le matériel potentiellement perdable",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "ab33025d-1377-495c-a775-d98a5c713e79": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m32",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M32",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "5dd77972-541f-4544-9ef6-31c2aa2dbae6",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M32: Sécuriser la connexion réseau des postes utilisés en situation de nomadisme",
            "style": "leaf",
            "assessable": true,
            "description": "Sécuriser la connexion réseau des postes utilisés en situation de nomadisme",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "e6d46093-00dc-4f3d-84f5-84c9517c1ecc": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m33",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M33",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "b46df402-df0f-4481-b506-4a135d3fa74c",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M33: Adopter des politiques de sécurité dédiées aux terminaux mobiles",
            "style": "leaf",
            "assessable": true,
            "description": "Adopter des politiques de sécurité dédiées aux terminaux mobiles",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "5b8f3eba-59f2-4181-996b-32ab49b1a898": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m34",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M34",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "c700d55c-e846-458d-8345-d6e5c6500cca",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M34: Définir une politique de mise à jour des composants du système d’information",
            "style": "leaf",
            "assessable": true,
            "description": "Définir une politique de mise à jour des composants du système d’information",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "c70f2cc4-a7c3-482a-88f4-1e79e378fa30": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m35",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M35",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "c7a18902-666b-4a2a-b9a8-0eadc50e53ca",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M35: Anticiper la fin de la maintenance des logiciels et systèmes et limiter les adhérences logicielles",
            "style": "leaf",
            "assessable": true,
            "description": "Anticiper la fin de la maintenance des logiciels et systèmes et limiter les adhérences logicielles",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "9acfc55a-5a66-42fd-859a-1dbb3a37e931": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m36",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M36",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "ca7da096-a03c-4c03-8809-7515ce20f015",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M36: Activer et configurer les journaux des composants les plus importants",
            "style": "leaf",
            "assessable": true,
            "description": "Activer et configurer les journaux des composants les plus importants",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "1034aa65-5ee7-47e3-8925-cefafbd36685": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m37",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M37",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "933d01f3-55c5-4553-8ef8-d77e20c6f12a",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M37: Définir et appliquer une politique de sauvegarde des composants critiques",
            "style": "leaf",
            "assessable": true,
            "description": "Définir et appliquer une politique de sauvegarde des composants critiques",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "1c183a2a-813b-4abf-a811-bbe2e061d997": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m38",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M38",
            "name": null,
            "implementation_groups": [
              "3",
              "4"
            ],
            "ra_id": "ff0b7ac4-a902-4b53-beb6-83a93a10f2ea",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M38: Procéder à des contrôles et audits de sécurité réguliers puis appliquer les actions correctives",
            "style": "leaf",
            "assessable": true,
            "description": "Procéder à des contrôles et audits de sécurité réguliers puis appliquer les actions correctives",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "1fbbecc8-0d6a-4c93-a7cb-1825549e8b7c": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m39",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M39",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "5d27bf11-d510-45f7-bc72-1a8d1db9a54f",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M39: Désigner un référent en sécurité des systèmes d’information et le faire connaître auprès du personnel",
            "style": "leaf",
            "assessable": true,
            "description": "Désigner un référent en sécurité des systèmes d’information et le faire connaître auprès du personnel",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          },
          "60ffa6a9-7912-4cd9-ae7d-ff9a0564885a": {
            "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:m40",
            "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node366",
            "ref_id": "M40",
            "name": null,
            "implementation_groups": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ra_id": "5365e9e8-d57f-44f4-9d84-1b53dd1581e1",
            "status": "to_do",
            "result": "not_assessed",
            "is_scored": false,
            "score": null,
            "max_score": 100,
            "mapping_inference": {},
            "status_display": "To do",
            "status_i18n": "toDo",
            "result_i18n": "notAssessed",
            "node_content": "M40: Définir une procédure de gestion des incidents de sécurité",
            "style": "leaf",
            "assessable": true,
            "description": "Définir une procédure de gestion des incidents de sécurité",
            "children": {},
            "resultCounts": {
              "not_assessed": 1,
              "to_do": 1
            }
          }
        },
        "resultCounts": {
          "not_assessed": 39,
          "to_do": 39
        }
      }
    },
    "resultCounts": {
      "not_assessed": 39,
      "to_do": 39
    }
  },
  "c9370842-8cc9-46a1-82fc-af5f8d59e31d": {
    "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:terminologie",
    "parent_urn": null,
    "ref_id": "Terminologie",
    "name": null,
    "implementation_groups": null,
    "ra_id": "81e9e4a0-425f-42a0-9ce6-918cfc721e03",
    "status": "to_do",
    "result": "not_assessed",
    "is_scored": false,
    "score": null,
    "max_score": 100,
    "mapping_inference": {},
    "status_display": "To do",
    "status_i18n": "toDo",
    "result_i18n": "notAssessed",
    "node_content": "Terminologie",
    "style": "node",
    "assessable": false,
    "description": null,
    "children": {
      "1df6b761-a7cb-4a6c-b440-19026f6c4e59": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node407",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:terminologie",
        "ref_id": null,
        "name": "ANSSI ",
        "implementation_groups": null,
        "ra_id": "858065d4-db6d-44fe-8a1d-a72d68276069",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "ANSSI : Agence Nationale de la Sécurité des Systèmes d'Information",
        "style": "leaf",
        "assessable": false,
        "description": "Agence Nationale de la Sécurité des Systèmes d'Information",
        "children": {},
        "resultCounts": {}
      },
      "3156a11f-0754-40b9-97e7-e0b2083aa1d3": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node408",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:terminologie",
        "ref_id": null,
        "name": "CAMO ",
        "implementation_groups": null,
        "ra_id": "18e3e370-f30b-46a1-abac-88fd54b418a6",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "CAMO : Continuing Airworthiness Management Organisation ",
        "style": "leaf",
        "assessable": false,
        "description": "Continuing Airworthiness Management Organisation ",
        "children": {},
        "resultCounts": {}
      },
      "af403829-b6b7-41f6-b884-1f6281c56542": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node409",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:terminologie",
        "ref_id": null,
        "name": "DOA ",
        "implementation_groups": null,
        "ra_id": "b5210b90-a4c7-479b-8696-49955e5aa623",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "DOA : Design Organisation Approval ",
        "style": "leaf",
        "assessable": false,
        "description": "Design Organisation Approval ",
        "children": {},
        "resultCounts": {}
      },
      "a57d17c2-0d62-41fb-a121-40535c9d9f11": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node410",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:terminologie",
        "ref_id": null,
        "name": "DSAC ",
        "implementation_groups": null,
        "ra_id": "6ce14a5b-0b91-4023-91b8-e649daab2161",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "DSAC : Direction de la Sécurité de l’Aviation Civile ",
        "style": "leaf",
        "assessable": false,
        "description": "Direction de la Sécurité de l’Aviation Civile ",
        "children": {},
        "resultCounts": {}
      },
      "09a7d644-476c-4837-8664-71a5485eb68b": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node411",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:terminologie",
        "ref_id": null,
        "name": "FNAM ",
        "implementation_groups": null,
        "ra_id": "8563ffb7-9afe-4439-99b8-7e5e4a0c6aed",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "FNAM : Fédération Nationale de l’Aviation Marchande",
        "style": "leaf",
        "assessable": false,
        "description": "Fédération Nationale de l’Aviation Marchande",
        "children": {},
        "resultCounts": {}
      },
      "8b697607-c5c5-455b-959c-224b05df15e4": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node412",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:terminologie",
        "ref_id": null,
        "name": "FSTD ",
        "implementation_groups": null,
        "ra_id": "ed76b264-65c0-4152-90c7-5a72b34a9ba3",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "FSTD : Flight Simulation Training Device ",
        "style": "leaf",
        "assessable": false,
        "description": "Flight Simulation Training Device ",
        "children": {},
        "resultCounts": {}
      },
      "fda42fef-3858-499f-851c-41ca2db8953d": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node413",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:terminologie",
        "ref_id": null,
        "name": "LPM ",
        "implementation_groups": null,
        "ra_id": "a1a9e4be-d3ef-4def-a911-03f68447f850",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "LPM : Loi de Programmation Militaire ",
        "style": "leaf",
        "assessable": false,
        "description": "Loi de Programmation Militaire ",
        "children": {},
        "resultCounts": {}
      },
      "8294eec3-c50a-47e8-bd48-2231ec2b524e": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node414",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:terminologie",
        "ref_id": null,
        "name": "NIS ",
        "implementation_groups": null,
        "ra_id": "bed0c60e-d1ad-4d16-ac8d-985feeebdd40",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "NIS : Network and Information Security ",
        "style": "leaf",
        "assessable": false,
        "description": "Network and Information Security ",
        "children": {},
        "resultCounts": {}
      },
      "ea5c37c9-7d9a-4a09-92cd-f528813c3b12": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node415",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:terminologie",
        "ref_id": null,
        "name": "OIV ",
        "implementation_groups": null,
        "ra_id": "c8357e4b-4d16-412e-b9ad-dfccd4596769",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "OIV : Opérateur d'Importance Vitale ",
        "style": "leaf",
        "assessable": false,
        "description": "Opérateur d'Importance Vitale ",
        "children": {},
        "resultCounts": {}
      },
      "1d2d74b4-943e-4409-be46-5250fd2aec35": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node416",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:terminologie",
        "ref_id": null,
        "name": "OSE ",
        "implementation_groups": null,
        "ra_id": "38fb8aba-fed7-4466-a332-a555a2fe1260",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "OSE : Opérateur de Service Essentiel",
        "style": "leaf",
        "assessable": false,
        "description": "Opérateur de Service Essentiel",
        "children": {},
        "resultCounts": {}
      },
      "e05993c4-45f6-4394-bdcc-8b8526f41821": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node417",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:terminologie",
        "ref_id": null,
        "name": "Part - IS ",
        "implementation_groups": null,
        "ra_id": "c71790f7-65ef-4c08-9271-8986039a57aa",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "Part - IS : Part - Information Security ",
        "style": "leaf",
        "assessable": false,
        "description": "Part - Information Security ",
        "children": {},
        "resultCounts": {}
      },
      "fa5624fd-68de-4937-a49f-7b5b722be800": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node418",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:terminologie",
        "ref_id": null,
        "name": "POA ",
        "implementation_groups": null,
        "ra_id": "64fd84d7-d98c-472f-8492-a2c4a2363aea",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "POA : Production Organisation Approval ",
        "style": "leaf",
        "assessable": false,
        "description": "Production Organisation Approval ",
        "children": {},
        "resultCounts": {}
      },
      "78da06a6-8941-4fbb-9988-8736cbec638d": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node419",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:terminologie",
        "ref_id": null,
        "name": "SeMS ",
        "implementation_groups": null,
        "ra_id": "52089af2-1b73-40f0-96b8-99a1120bf7f7",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "SeMS : Security Management System - Système de management de la sûreté  ",
        "style": "leaf",
        "assessable": false,
        "description": "Security Management System - Système de management de la sûreté  ",
        "children": {},
        "resultCounts": {}
      },
      "0463ef21-f4f3-4d41-94f4-b79626242e60": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node420",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:terminologie",
        "ref_id": null,
        "name": "SGS ",
        "implementation_groups": null,
        "ra_id": "90da0ded-e5b6-4881-9331-d803ceca88bf",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "SGS : Système de Gestion de la Sécurité (de l’aviation civile) ",
        "style": "leaf",
        "assessable": false,
        "description": "Système de Gestion de la Sécurité (de l’aviation civile) ",
        "children": {},
        "resultCounts": {}
      },
      "f81cec7e-04a2-48c9-b76c-0b982aa31db2": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node421",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:terminologie",
        "ref_id": null,
        "name": "SIE ",
        "implementation_groups": null,
        "ra_id": "1f7634b0-7959-47cd-9e31-7af973612a35",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "SIE : Système d’Information Essentiel",
        "style": "leaf",
        "assessable": false,
        "description": "Système d’Information Essentiel",
        "children": {},
        "resultCounts": {}
      },
      "1c816225-8f9f-43e6-9123-008ea62928ee": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node422",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:terminologie",
        "ref_id": null,
        "name": "SIIV ",
        "implementation_groups": null,
        "ra_id": "4ebe90d8-4d8b-4263-ae30-1b1a18a584ce",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "SIIV : Système d’Information d’Importance Vitale",
        "style": "leaf",
        "assessable": false,
        "description": "Système d’Information d’Importance Vitale",
        "children": {},
        "resultCounts": {}
      },
      "d9d905a1-069f-478d-b58c-fb8a54dc22a4": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node423",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:terminologie",
        "ref_id": null,
        "name": "SMSI ",
        "implementation_groups": null,
        "ra_id": "d2426453-cb91-45cc-9fbe-0568861db049",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "SMSI : Système de Management de la Sécurité de l'Information",
        "style": "leaf",
        "assessable": false,
        "description": "Système de Management de la Sécurité de l'Information",
        "children": {},
        "resultCounts": {}
      },
      "76bcfae1-283d-435d-98d5-6a221251c263": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node424",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:terminologie",
        "ref_id": null,
        "name": "SSI ",
        "implementation_groups": null,
        "ra_id": "5e3d96ab-c107-4ce7-87bf-f2ac0b8cc57c",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "SSI : Sécurité des Systèmes d'Information ",
        "style": "leaf",
        "assessable": false,
        "description": "Sécurité des Systèmes d'Information ",
        "children": {},
        "resultCounts": {}
      },
      "05a398fd-00f5-4cc5-9123-076a60728d9d": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node425",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:terminologie",
        "ref_id": null,
        "name": "UAF ",
        "implementation_groups": null,
        "ra_id": "77fa9395-6439-40c1-8e48-b8cc77bd297e",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "UAF : Union des Aéroports Français",
        "style": "leaf",
        "assessable": false,
        "description": "Union des Aéroports Français",
        "children": {},
        "resultCounts": {}
      },
      "2336b6fd-10e9-45be-abd5-b91c09f75e3a": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node426",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:terminologie",
        "ref_id": null,
        "name": "UE ",
        "implementation_groups": null,
        "ra_id": "b45ec3c3-80be-4b17-ae2b-a215fb519741",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "UE : Union Européenne",
        "style": "leaf",
        "assessable": false,
        "description": "Union Européenne",
        "children": {},
        "resultCounts": {}
      },
      "ab8c9506-e22b-487e-8ba8-0f53599961a5": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node427",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:terminologie",
        "ref_id": null,
        "name": "UAS ",
        "implementation_groups": null,
        "ra_id": "a5c616d1-dba9-4d03-b460-1d82d5a01aa0",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "UAS : Unmanned Aircraft system - Systèmes d’aéronefs sans équipage à bord",
        "style": "leaf",
        "assessable": false,
        "description": "Unmanned Aircraft system - Systèmes d’aéronefs sans équipage à bord",
        "children": {},
        "resultCounts": {}
      },
      "d22a1fe1-4748-452a-ba42-a1f65f99b567": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node428",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:terminologie",
        "ref_id": null,
        "name": "U-Space ",
        "implementation_groups": null,
        "ra_id": "a4ee53ae-23ff-48f7-a978-d48749a07052",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "U-Space : Une zone géographique UAS désignée par les États membres, dans laquelle les exploitations d’UAS ne sont autorisées qu’avec l’appui de services U-spac ",
        "style": "leaf",
        "assessable": false,
        "description": "Une zone géographique UAS désignée par les États membres, dans laquelle les exploitations d’UAS ne sont autorisées qu’avec l’appui de services U-spac ",
        "children": {},
        "resultCounts": {}
      },
      "8c8422ee-f208-4107-b49a-034480769759": {
        "urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:node429",
        "parent_urn": "urn:intuitem:risk:req_node:c3cf-ed1-v1:terminologie",
        "ref_id": null,
        "name": "USSP ",
        "implementation_groups": null,
        "ra_id": "1a8c4d3a-d334-4adb-9b34-9d899e0ee588",
        "status": "to_do",
        "result": "not_assessed",
        "is_scored": false,
        "score": null,
        "max_score": 100,
        "mapping_inference": {},
        "status_display": "To do",
        "status_i18n": "toDo",
        "result_i18n": "notAssessed",
        "node_content": "USSP : U-space Service Provider - Un service U-space est un service reposant sur des services numériques et l’automatisation de fonctions, conçu pour garantir à un grand nombre d’UAS un accès sécurisé, sûr et efficace à l’espace aérien U-space",
        "style": "leaf",
        "assessable": false,
        "description": "U-space Service Provider - Un service U-space est un service reposant sur des services numériques et l’automatisation de fonctions, conçu pour garantir à un grand nombre d’UAS un accès sécurisé, sûr et efficace à l’espace aérien U-space",
        "children": {},
        "resultCounts": {}
      }
    },
    "resultCounts": {}
  }
};


export const possibleOptions = [
    { id: 'not_assessed', label: 'Not Assessed' },
    { id: 'non_compliant', label: 'Non Compliant' },
    { id: 'partially_compliant', label: 'Partially Compliant' },
    { id: 'compliant', label: 'Compliant' },
    { id: 'not_applicable', label: 'Not Applicable' },
];

export const possibleOptionsColorMap = {
    not_applicable: '#6c757d',
    not_assessed: '#d1d5db',
    partially_compliant: '#fde047',
    non_compliant: '#f87171',
    compliant: '#86efac',
};
