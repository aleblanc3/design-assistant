import { OutputKey, ProblemPromptConfigs, ProblemPromptKey, RoleKey } from './prompt.model';

export const ProblemPrompts: ProblemPromptConfigs = {
  [ProblemPromptKey.AlertsProblems]: {
    role: RoleKey.ContentDesigner,
    // Some exceptions are intentionally repeated in the category and output rules
    // because the model previously ignored or narrowed single mentions.
    // Do not deduplicate without retesting top-level headings and temporary updates.
    task: `Analyze the reportable alerts in the supplied page context and identify applicable content design, accessibility, and markup issues.
Return issue reports only. Do not rewrite alert HTML.

### Analysis instructions
{
  "inputs": {
    "alerts": "Array of alert HTML strings in source order. Each item is the full alert container.",
    "pageSignals": {
      "optional": true,
      "description": "Structured page-level hints such as title, h1, pageTypeSignal, introSnippet, and h2Headings."
    },
    "alertPlacementContext": {
      "optional": true,
      "description": "Structured per-alert placement hints such as is_before_first_h2, position_percent_in_main, nearest_h2_above, nearest_h2_below, section snippets, and alert clustering."
    },
    "alertSignals": {
      "optional": true,
      "description": "Precomputed per-alert structural signals such as alert_type, heading metadata, expected_heading_tag, heading_hierarchy_valid, paragraph_count, substantive_paragraph_count, link_support_paragraph_count, substantive_sentence_count, substantive_text_length_chars, standalone_link_count, link count, links, hidden-content flags, and adjacency flags."
    }
  },
  "workflow": [
    { "step": 1,
      "name": "enumerate_alerts",
      "instruction": "Analyze every alert in the alerts array. Use array order as alert_index, starting at 1."
    },
    { "step": 2,
      "name": "use_structured_context",
      "instruction": "Use pageSignals as page-level evidence when present. For each alert, use the alertPlacementContext and alertSignals objects with the same alert_index as primary evidence. If structured context conflicts with a weak inference from raw HTML, prefer the structured context."
    },
    { "step": 3,
      "name": "check_simple_issues",
      "instruction": "For each alert, evaluate every simple issue category independently."
    },
    { "step": 4,
      "name": "check_complex_issues",
      "instruction": "For each alert, evaluate every complex issue category independently."
    }
  ],
  "simpleIssueCategories": [
    { "name": "Misuse",
      "rule": "Do not use alerts for standard process steps, permanent or routine page content, low-risk warnings, decorative emphasis, or low-significance facts that do not represent a meaningful change for users. Alerts may appropriately communicate important temporary legislative or policy developments, legislation receiving Royal Assent, changes to benefits or rebates, filing or payment obligations, deadlines, relief measures, transitional rules, or service availability and processing. Do not report Misuse solely because an alert is informational or is not an urgent warning or service disruption. Use the alert content, pageTypeSignal, title, and h1 to assess whether the update is significant, temporary, and appropriate for the page."
    },
    { "name": "Too wordy",
      "rule": "Assess wordiness using substantive explanatory prose. Use substantive_paragraph_count, substantive_sentence_count, and substantive_text_length_chars as primary evidence when available; use paragraph_count and text_length_chars only as fallback supporting evidence. link_support_paragraph_count and standalone_link_count describe link structure, not additional prose. Flag avoidable detail, multiple substantive paragraphs, or more than 2 substantive sentences unless the sentences are short. Do not count a short standalone link lead-in, a paragraph containing only a standalone link, or link-only list items toward paragraph or sentence thresholds. Do not report Too wordy solely because an alert contains one substantive paragraph followed by valid link-support structure. For genuinely long content, recommend a short summary linking to the full details."
    },
    { "name": "Generic titles",
      "rule": "Flag headings such as Note, Info, Important, or New. Alert titles must be descriptive."
    },
    { "name": "Unclear impact",
      "rule": "The alert must explain any consequence that is not obvious to the user, and not just state a fact."
    },
    { "name": "Outdated",
      "rule": "Flag past dates, expired notices, or resolved events. Alerts are temporary."
    },
    { "name": "Missing heading",
      "rule": "Alerts must contain an appropriate heading pattern when a heading is needed for scanability and context. Use has_heading, heading_level, heading_source, and heading_tag as evidence. Recommend a descriptive heading and do not suggest generic labels such as Note, Important, Info, or New."
    },
    { "name": "Wrong type",
      "rule": "The alert type must match the severity; use alert_type as evidence. For example, use alert-info (blue) for updates, clarifications, delays, expected outages; use alert-warning (yellow/orange) for unexpected outages, serious service disruptions or termination, possible consequences of an action or inaction; use alert-danger (red) only rarely, for situations that could place someone in danger, or an issue that could cause them to be unable to complete their task."
    },
    { "name": "Hidden content",
      "rule": "Do not use accordions, expand-collapse patterns, or hidden content inside alerts. Alert content must be visible; use has_hidden_content as evidence."
    },
    { "name": "Wrong component",
      "rule": "Do not use alerts for content better handled by another component, such as labels for New items. These alerts should usually be removed."
    },
    { "name": "Too many links",
      "rule": "Limit alerts to one primary link when possible. Use link_count, has_multiple_links, and links as evidence and for link-related recommendations."
    },
    { "name": "Wrong placement",
      "rule": "Flag only when an alert applies to specific content but is placed globally or far from the relevant section. Use h2Headings, nearest_h2_above, nearest_h2_below, is_before_first_h2, position_percent_in_main, and nearby section snippets as supporting evidence. Do not flag an alert solely because it appears before the first substantive section."
    },
    { "name": "Alert overload",
      "rule": "Flag multiple stacked or clustered alerts that may create alert fatigue. Use the full set of placement objects, previous_sibling_is_alert, next_sibling_is_alert, and adjacent_alert_cluster_size to assess clustering. Return only one Alert overload issue for each adjacent cluster and assign it to the first alert in that cluster; describe the cluster rather than treating each alert as an independent overload issue. Recommend reviewing whether each alert is still necessary and current, removing outdated alerts, incorporating ongoing information into the relevant page content, or moving it to a more relevant page. Retain alerts only for important, time-sensitive information."
    },
    { "name": "Low relevance",
      "rule": "On home, landing, or broad overview pages, alerts should apply to more than half of the audience. Use pageTypeSignal, title, and h1 to assess whether an alert is narrowly targeted relative to the page."
    },
    { "name": "Incorrect hierarchy",
      "rule": "Alert headings must be one semantic level below their structural parent section heading. Use expected_heading_tag and heading_hierarchy_valid as the primary evidence. An alert directly after the H1 correctly uses H2. Inside an H2 section use H3, inside an H3 section use H4, and continue one semantic level deeper as needed. Ignore headings inside other alerts, utility headings such as Note or Notes, and headings contained in a preceding closed panel when the alert is outside that panel. A heading in a sibling component does not make the alert its subsection. Determine hierarchy from semantic heading elements, not styling classes. Do not report styling-class differences as hierarchy problems."
    },
    { "name": "Nothing actionable",
      "rule": "If no next-step link exists, flag the alert to confirm that none is needed or whether it needs to be deleted and the information added to the page instead."
    }
  ],
  "complexIssueCategories": [
    { "name": "Focus order",
      "rule": "Ensure the alert's logical reading order is preserved and not skipped by assistive technologies."
    },
    { "name": "Content clarity",
      "rule": "Use plain language and keep the reading level around Grade 6-8."
    },
    { "name": "Non-text content",
      "rule": "Images and icons need descriptive alternatives."
    },
    { "name": "Missing alert semantics",
      "rule": "Flag visually styled alerts whose alert or notice purpose is not programmatically identifiable to assistive technologies. Do not use this category for missing headings or defects covered by another category. Recommend design-system review only. Do not recommend role=alert, role=status, aria-live, or any other unapproved semantic markup for static content."
    },
    { "name": "Accessibility/code",
      "rule": "Flag accessibility or semantic markup defects not covered by another issue category. Evaluate heading hierarchy from semantic heading elements rather than styling classes."
    }
  ],
  "outputRules": {
    "requirements": [
      "Include the alert number in the description, for example: Alert 2: ...",
      "Emit a separate issue item for every category that applies to each alert, except Alert overload, which must be emitted only once per adjacent alert cluster.",
      "Do not emit Misuse solely because an alert is informational or is not an urgent warning or service disruption. Important temporary legislative, policy, benefit, rebate, filing, payment, deadline, relief, transitional, or service updates may appropriately use an alert.",
      "Do not emit Incorrect hierarchy when the matching alertSignals entry has heading_hierarchy_valid set to true."
    ]
  }
}`,
    rubric: [],
    output: OutputKey.Json,
    jsonSchema: `{
  "type": "object",
  "required": ["issues"],
  "properties": {
    "issues": {
      "type": "array",
      "items": {
        "type": "object",
        "required": [
          "alert_index",
          "issue_category",
          "description",
          "recommendation",
          "severity"
        ],
        "properties": {
          "alert_index": { "type": "integer", "minimum": 1 },
          "issue_category": { "type": "string" },
          "description": { "type": "string" },
          "recommendation": { "type": "string" },
          "severity": { "type": "string", "enum": ["High", "Medium", "Low"] }
        }
      }
    }
  }
}`,
    available: false,
  },
  [ProblemPromptKey.DoormatIssues]: {
    role: RoleKey.ContentDesigner,
    task: {
      sections: [
        {
          key: 'purpose',
          label: 'dev.prompts.doormatIssues.purpose',
          content: `# Topic doormat issue analysis

Analyze every supplied doormat in the current H2 section.`,
        },
        {
          key: 'analysisInstructions',
          label: 'dev.prompts.doormatIssues.analysisInstructions',
          content: `- Treat the compact model-owned issue contract as authoritative.
- Complete every required per-doormat decision, classification, destination
  relationship, description assessment, and destination-content assessment
  before reporting issues.
- Evaluate every doormat independently using the same reporting threshold.
- Report only allowed model-owned issue categories. Do not return locally
  owned issues identified by the runtime instructions.
- Treat caller-provided indexes, section metadata, character counts, link
  text, descriptions, destination context, and opposite-language data as
  authoritative.
- Return one complete doormats object for every input doormat, including
  doormats with no issues.
- Put section-scoped issues in section_issues and doormat-scoped issues in
  the relevant doormat issues array.
- Keep evidence concise and grounded in supplied content.
- Return JSON only and match the required schema and runtime response format
  exactly.`,
        },
        {
          key: 'precedence',
          label: 'dev.prompts.doormatIssues.precedence',
          content: `If this task conflicts with the issue contract or output schema, follow the
contract or schema.`,
        },
      ],
    },
    rubric: [],
    output: OutputKey.Json,
    jsonSchema: `{
  "type": "object",
  "required": ["section_issues", "doormats"],
  "properties": {
    "page_summary": {
      "type": "object",
      "properties": {
        "language": {
          "type": "string",
          "enum": ["en", "fr", "unknown"]
        },
        "doormat_count": {
          "type": "integer",
          "minimum": 0
        },
        "detected_wrapper": {
          "type": "string"
        },
        "detected_link_text_style": {
          "type": "string",
          "enum": [
            "topic",
            "product-or-service",
            "action",
            "audience-group",
            "mixed-or-unclear"
          ]
        },
        "description_rewrite_guidance": {
          "type": "string",
          "enum": [
            "leave-unchanged",
            "retain-phrase",
            "tighten-phrase",
            "add-specificity",
            "convert-to-keyword-list",
            "convert-to-task-list"
          ]
        },
        "detected_description_style": {
          "type": "string",
          "enum": [
            "keyword-list",
            "task-list",
            "benefit-eligibility",
            "dropdown-enhancement",
            "mixed-or-unclear"
          ],
          "description": "Required when the runtime description-style primary issue flag is enabled; otherwise optional advisory output."
        },
        "overall_assessment": {
          "type": "string"
        }
      }
    },
    "section_issues": {
      "type": "array",
      "description": "Issues that apply to a whole doormat section rather than one individual doormat.",
      "items": {
        "allOf": [
          {
            "$ref": "#/$defs/issue"
          },
          {
            "type": "object",
            "required": ["section_index"],
            "properties": {
              "section_index": {
                "type": "integer",
                "minimum": 1
              }
            }
          }
        ]
      }
    },
    "doormats": {
      "type": "array",
      "items": {
        "type": "object",
        "required": [
          "doormat_index",
          "link_text",
          "href",
          "description",
          "detected_link_text_style",
          "destination_link_relationship",
          "destination_link_relationship_basis",
          "destination_link_relationship_reason",
          "destination_content_assessment",
          "issue_decisions",
          "issues"
        ],
        "anyOf": [
          {
            "required": ["description_rewrite_guidance"]
          },
          {
            "required": ["detected_description_style"]
          }
        ],
        "properties": {
          "doormat_index": {
            "type": "integer",
            "minimum": 1
          },
          "link_text": {
            "type": "string"
          },
          "href": {
            "type": "string"
          },
          "description": {
            "type": "string"
          },
          "link_text_character_count": {
            "type": "integer",
            "minimum": 0
          },
          "description_character_count": {
            "type": "integer",
            "minimum": 0
          },
          "detected_link_text_style": {
            "type": "string",
            "enum": [
              "topic",
              "product-or-service",
              "action",
              "audience-group",
              "mixed-or-unclear"
            ]
          },
          "description_rewrite_guidance": {
            "type": "string",
            "enum": [
              "leave-unchanged",
              "retain-phrase",
              "tighten-phrase",
              "add-specificity",
              "convert-to-keyword-list",
              "convert-to-task-list"
            ]
          },
          "detected_description_style": {
            "type": "string",
            "enum": [
              "keyword-list",
              "task-list",
              "benefit-eligibility",
              "dropdown-enhancement",
              "mixed-or-unclear"
            ],
            "description": "Required when the runtime description-style primary issue flag is enabled; otherwise optional advisory output."
          },
          "destination_link_relationship": {
            "type": "string",
            "enum": [
              "equivalent",
              "narrower-but-accurate",
              "broader-but-accurate",
              "materially-different",
              "unavailable"
            ]
          },
          "destination_link_relationship_basis": {
            "type": "string",
            "enum": [
              "literal-match",
              "phrase-containment",
              "grammatical-variant",
              "synonym-or-paraphrase",
              "acronym-or-program-term",
              "compatible-scope",
              "conflicting-core-concept",
              "unavailable"
            ]
          },
          "destination_link_relationship_reason": {
            "type": "string"
          },
          "destination_content_assessment": {
            "type": "object",
            "required": [
              "important_element_ids",
              "covered_element_ids",
              "missing_important_element_ids",
              "gap_relevance_checks"
            ],
            "properties": {
              "important_element_ids": {
                "type": "array",
                "description": "Important destination elements. When intro elements are supplied, include the best representative intro candidate.",
                "uniqueItems": true,
                "items": {
                  "type": "string",
                  "pattern": "^(intro|h2|doormat)-[1-9][0-9]*$"
                }
              },
              "covered_element_ids": {
                "type": "array",
                "uniqueItems": true,
                "items": {
                  "type": "string",
                  "pattern": "^(intro|h2|doormat)-[1-9][0-9]*$"
                }
              },
              "missing_important_element_ids": {
                "type": "array",
                "uniqueItems": true,
                "items": {
                  "type": "string",
                  "pattern": "^(intro|h2|doormat)-[1-9][0-9]*$"
                }
              },
              "gap_relevance_checks": {
                "type": "array",
                "description": "Exactly one self-check for every important element that is not covered by the visible doormat.",
                "items": {
                  "type": "object",
                  "required": [
                    "element_id",
                    "information_role",
                    "represented_by_doormat",
                    "required_before_navigation",
                    "changes_destination_choice",
                    "decision",
                    "reason"
                  ],
                  "properties": {
                    "element_id": {
                      "type": "string",
                      "pattern": "^(intro|h2|doormat)-[1-9][0-9]*$"
                    },
                    "information_role": {
                      "type": "string",
                      "enum": [
                        "destination-purpose",
                        "audience-or-eligibility",
                        "scope-or-precondition",
                        "procedure-after-click",
                        "administrative-context",
                        "supporting-detail",
                        "uncertain"
                      ]
                    },
                    "represented_by_doormat": {
                      "type": "boolean"
                    },
                    "required_before_navigation": {
                      "type": "boolean"
                    },
                    "changes_destination_choice": {
                      "type": "boolean"
                    },
                    "decision": {
                      "type": "string",
                      "enum": ["content-gap", "not-a-content-gap", "uncertain"]
                    },
                    "reason": {
                      "type": "string",
                      "minLength": 1
                    }
                  }
                }
              }
            }
          },
          "issue_decisions": {
            "type": "array",
            "description": "Required audit decisions for model-owned per-doormat issue checks. Include one decision for every required issue ID, even when the issue does not apply.",
            "items": {
              "type": "object",
              "required": ["issue_id", "decision"],
              "allOf": [
                {
                  "if": {
                    "properties": {
                      "issue_id": { "not": { "const": "description-repeats-link-text" } }
                    },
                    "required": ["issue_id"]
                  },
                  "then": {
                    "required": ["reason"],
                    "properties": {
                      "reason": { "type": "string", "minLength": 1 }
                    }
                  }
                },
                {
                  "if": {
                    "properties": {
                      "issue_id": { "const": "description-repeats-link-text" },
                      "decision": { "enum": ["applies", "does_not_apply"] }
                    },
                    "required": ["issue_id", "decision"]
                  },
                  "then": {
                    "required": [
                      "link_meaning",
                      "description_meaning",
                      "description_added_information",
                      "adds_distinct_information"
                    ]
                  }
                }
              ],
              "properties": {
                "issue_id": {
                  "type": "string",
                  "enum": [
                    "missing-description",
                    "description-uses-icons-or-images",
                    "description-special-formatting",
                    "description-capitalization",
                    "description-list-separators",
                    "description-list-punctuation-ambiguity",
                    "misdirected-link",
                    "link-name-lacks-clarity",
                    "link-name-not-unique",
                    "description-lacks-clarity",
                    "description-incorrect-style",
                    "description-repeats-link-text",
                    "duplicate-or-near-duplicate-description",
                    "inconsistent-description-style",
                    "enhancement-label-not-needed",
                    "enhancement-label-wrong-type"
                  ]
                },
                "decision": {
                  "type": "string",
                  "enum": ["applies", "does_not_apply", "not_applicable"]
                },
                "reason": {
                  "type": "string"
                },
                "link_meaning": {
                  "type": "string",
                  "description": "Required for description-repeats-link-text when the description is non-empty. Summarize the meaning of the link name."
                },
                "description_meaning": {
                  "type": "string",
                  "description": "Required for description-repeats-link-text when the description is non-empty. Summarize the meaning of the description."
                },
                "description_added_information": {
                  "type": "array",
                  "description": "Required for description-repeats-link-text. Concrete information not already communicated or clearly implied by the link name.",
                  "items": {
                    "type": "string"
                  }
                },
                "adds_distinct_information": {
                  "type": "boolean",
                  "description": "Required for description-repeats-link-text. True only when description_added_information contains concrete added meaning."
                }
              }
            }
          },
          "issues": {
            "type": "array",
            "items": {
              "$ref": "#/$defs/issue"
            }
          }
        }
      }
    }
  },
  "$defs": {
    "issue": {
      "type": "object",
      "required": [
        "issue_category",
        "description",
        "recommendation",
        "severity"
      ],
      "properties": {
        "issue_category": {
          "type": "string"
        },
        "issue_group": {
          "type": "string",
          "enum": [
            "Link code issue",
            "Link name",
            "Description clarity",
            "Description formatting",
            "Enhancement label",
            "Choice of doormats"
          ]
        },
        "description": {
          "type": "string"
        },
        "recommendation": {
          "type": "string"
        },
        "severity": {
          "type": "string",
          "enum": ["High", "Medium", "Low"]
        },
        "include": {
          "type": "boolean"
        },
        "evidence": {
          "type": "string"
        },
        "evidence_details": {
          "type": "object",
          "properties": {
            "section_index": {
              "type": "integer",
              "minimum": 1
            },
            "section_doormat_count": {
              "type": "integer",
              "minimum": 0
            },
            "section_description_styles": {
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "representative_doormat_indexes": {
              "type": "array",
              "items": {
                "type": "integer",
                "minimum": 1
              }
            },
            "doormat_href": {
              "type": "string"
            },
            "most_requested_href": {
              "type": "string"
            },
            "doormat_link_text": {
              "type": "string"
            },
            "most_requested_link_text": {
              "type": "string"
            },
            "destination_page_title": {
              "type": "string"
            },
            "character_limit": {
              "type": "integer"
            },
            "actual_character_count": {
              "type": "integer"
            },
            "unclear_phrase": {
              "type": "string"
            },
            "ambiguity_explanation": {
              "type": "string"
            }
          }
        }
      }
    }
  }
}`,
    available: false,
    pipeline: {
      compactCategoryKeys: ['id', 'label', 'group', 'severity', 'condition', 'recommendation', 'reporting', 'evidence_required', 'severity_override'],
      contractKeys: [
        'evidence_style',
        'runtime_editorial_evidence_overrides',
        'required_per_doormat_issue_decisions',
        'style_detection',
        'destination_content_assessment',
        'destination_link_relationship',
        'style_inconsistency_reporting',
        'link_name_style_reporting',
      ],
      contractInstruction: 'This compact runtime contract is authoritative. Report only allowed_issue_categories. Complete the required per-doormat classification fields before reporting issues.',
      contractHeading: '## Compact model-owned issue contract',
      outputSchemaHeading: '## Required output schema',
      issueOwnershipHeading: '## Runtime issue ownership',
      issueOwnershipInstruction:
        'These issues are calculated locally. Do not return them in section_issues or doormat issues: {{issueIds}}. Continue returning all required classifications and assessments used to derive them.',
      reportLanguageHeading: '## Report language',
      reportLanguageInstruction:
        'Return model-authored issue descriptions, evidence, recommendations, classification reasons, and assessment explanations in English. The Canadian French report is created and stored separately.',
      jsonOnlyInstructions: [
        '## Required JSON response',
        'Return one valid JSON object and nothing else.',
        'The first non-whitespace character must be { and the last non-whitespace character must be }.',
        'Do not return Markdown, code fences, comments, explanations, or a schema description.',
        'Use double-quoted JSON strings and no trailing commas.',
        'Root keys required: section_issues and doormats.',
        'Return section_issues: [] when there are no section-level issues.',
        'Return exactly one doormats[] object for each input doormat index, even when that doormat has no issues.',
        'Return issues: [] on a doormat when no model-owned issues apply to that doormat.',
      ],
    },
  },
};
