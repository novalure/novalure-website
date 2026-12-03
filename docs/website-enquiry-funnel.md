# NovaLure website enquiry funnel

The site distinguishes the developer sales path from the agent and educational paths. Developer calls to action add the non-personal intent marker `?anliegen=neubau`; the contact form then preselects the existing `full_journey` service. Contact requests, Playbook delivery and marketing consent remain separate.

Measure monthly by language and entry path:

| Step | Evidence |
| --- | --- |
| Form started | `contact_inquiry_start`, emitted once per form mount after interaction. Existing analytics consent gate applies. |
| Confirmed enquiry | `contact_inquiry_submit` only after a successful server response; use unique intake receipts for operational totals. |
| Suitable development | Record a confirmed developer or authorised project representative, identified development and fit for the service in the existing operational CRM review. Do not infer this from web clicks. |
| First meeting agreed | Count meetings actually confirmed, not clicks on a booking link. |
| Pilot outcome | Track qualified viewing requests and viewings that actually happened, separately. Publish only verified and approved evidence. |

Browser events carry language and a coarse entry type, not name, email or free-form notes. Do not embed CRM/customer data in analytics. For an approved live acceptance, use one labelled test-only enquiry and verify one receipt, the expected confirmation, and no duplicate on a safe retry. The preview browser test instead intercepts the POST, so it never writes to the CRM or sends mail.
