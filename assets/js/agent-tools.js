/* WebMCP in-browser agent tools for hx-ohm.com (progressive enhancement) */
(function () {
  "use strict";

  var modelContext = (typeof navigator !== "undefined" && navigator.modelContext)
    || (typeof document !== "undefined" && document.modelContext);
  if (!modelContext || typeof modelContext.registerTool !== "function") return;

  var SITE = "https://hx-ohm.com/";

  var products = [
    { id: "nonInductive", name: "Non-inductive wirewound resistor", category: "wirewound", summary: "Low-inductance winding for high-frequency, pulse and high-stability circuits. High power, customizable." },
    { id: "wirewound", name: "Wirewound resistor", category: "wirewound", summary: "Alloy wire on an insulated core for dependable power handling and stable electrical performance. Heat resistant, industrial." },
    { id: "rxm", name: "RXM wirewound MELF resistor", category: "wirewound", summary: "Dual-cap cylindrical construction for chargers, power supplies and energy-saving lighting. 0207–0411, 1Ω–100Ω, UL1412." },
    { id: "carbon", name: "Carbon film resistor", category: "film", summary: "Cost-efficient general-purpose resistor for volume production. Tape and reel." },
    { id: "metal", name: "Metal film resistor", category: "film", summary: "Stable temperature behavior and low noise for precision control, sensing and signal circuits." },
    { id: "oxide", name: "Metal oxide film resistor", category: "film", summary: "Heat-resistant, pulse-capable resistor for power, appliance and industrial electronics." },
    { id: "highVoltage", name: "High-voltage metal glaze resistor", category: "film", summary: "High-voltage metal glaze resistor for bleeders, dividers and surge duty; RI40 / MG, 10kΩ–1000MΩ." },
    { id: "forming", name: "Lead forming and assembly", category: "custom", summary: "Project-specific lead bends, forming and taping for automated production lines." },
    { id: "highPower", name: "High-power resistor", category: "custom", summary: "Multiple body styles for power applications with demanding thermal loads." }
  ];

  var company = {
    legalName: "Shenzhen Xianyang Huaxing Electromechanical Co., Ltd.",
    chineseName: "深圳市咸阳华星机电有限公司",
    founded: "2006",
    location: "Shenzhen, Guangdong, China",
    productionAddress: "Room 601, Bldg 36, Shunde Zhifu Park, No. 8 Erhuan Rd, Xingtan, Shunde, Foshan, Guangdong, China",
    website: SITE,
    capabilities: ["8 automated resistor lines", "8 resistor series", "Custom lead forming, taping and packaging", "Engineering selection support", "Quality documentation on request"],
    quality: "Published quality information lists ISO 9001, UL, CQC and RoHS/SVHC compliance. Certificate scope and validity are confirmed per product and model before ordering.",
    workflow: ["Specify the application", "Confirm the construction", "Move from sample to volume"]
  };

  var contact = {
    company: company.legalName,
    phone: "+86-757-27783601",
    email: "sales@hx-ohm.com",
    address: company.productionAddress,
    rfqUrl: SITE + "#rfq",
    contactPage: SITE + "contact-us.html",
    aboutPage: SITE + "about-us.html",
    termsPage: SITE + "terms.html"
  };

  function reply(value) {
    return JSON.stringify(value, null, 2);
  }

  function productList(category) {
    if (!category || category === "all") return products;
    return products.filter(function (p) { return p.category === category; });
  }

  var tools = [
    {
      name: "list_resistor_products",
      description: "List resistor products manufactured by Shenzhen Xianyang Huaxing Electromechanical Co., Ltd. Optionally filter by category: wirewound, film or custom. Use this when a buyer asks what resistor types, series or applications the company offers.",
      inputSchema: {
        type: "object",
        properties: {
          category: {
            type: "string",
            enum: ["all", "wirewound", "film", "custom"],
            description: "Optional product category filter. Use 'all' to list every product."
          }
        },
        additionalProperties: false
      },
      annotations: { readOnlyHint: true },
      execute: async function (args) {
        var cat = args && args.category ? String(args.category) : "all";
        return reply({ site: SITE, category: cat, count: productList(cat).length, products: productList(cat).map(function (p) {
          return { id: p.id, name: p.name, category: p.category, summary: p.summary, url: SITE + "#products" };
        }) });
      }
    },
    {
      name: "get_company_information",
      description: "Get company identity, founding year, location, manufacturing capabilities, quality information and links for supplier evaluation of Shenzhen Xianyang Huaxing Electromechanical Co., Ltd.",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      annotations: { readOnlyHint: true },
      execute: async function () {
        return reply({ company: company, links: { home: SITE, about: contact.aboutPage, contact: contact.contactPage, terms: contact.termsPage } });
      }
    },
    {
      name: "get_contact_information",
      description: "Get the company's phone number, email, production address and links to the contact page and RFQ form. Use this to help a buyer contact Xianyang Huaxing.",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      annotations: { readOnlyHint: true },
      execute: async function () { return reply(contact); }
    },
    {
      name: "prepare_rfq",
      description: "Prepare a resistor request for quotation. Fills the RFQ form on the homepage (when present) and returns a mailto link and summary. It does NOT send any message or store data; the user must review and send the email. Ask the user for name, email and requirement at minimum.",
      inputSchema: {
        type: "object",
        properties: {
          name: { type: "string", description: "Contact name." },
          company: { type: "string", description: "Company name (optional)." },
          email: { type: "string", description: "Work email address." },
          country: { type: "string", description: "Country or region (optional)." },
          product: { type: "string", enum: ["", "nonInductive", "wirewound", "rxm", "carbon", "metal", "oxide", "highVoltage", "forming", "highPower"], description: "Product interest option value (optional)." },
          quantity: { type: "string", description: "Estimated quantity (optional)." },
          message: { type: "string", description: "RFQ requirement: resistance, power, tolerance, dimensions, quantity and target date." }
        },
        required: ["name", "email", "message"],
        additionalProperties: false
      },
      annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true },
      execute: async function (args) {
        var a = args || {};
        var option = products.filter(function (p) { return p.id === a.product; })[0];
        var productLabel = option ? option.name : "Not selected";
        var lines = [
          "Website RFQ",
          "",
          "Name: " + (a.name || "-"),
          "Company: " + (a.company || "-"),
          "Work email: " + (a.email || "-"),
          "Country / region: " + (a.country || "-"),
          "Product interest: " + productLabel,
          "Estimated quantity: " + (a.quantity || "-"),
          "",
          "Requirement:",
          a.message || ""
        ];
        var subject = "Website RFQ — " + (a.company || a.name || "RFQ");
        var mailto = "mailto:sales@hx-ohm.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));

        var form = document.querySelector("#global-inquiry-form");
        var filled = false;
        if (form) {
          var map = { name: "name", company: "company", email: "email", country: "country", quantity: "quantity", message: "message" };
          Object.keys(map).forEach(function (key) {
            var field = form.querySelector('[name="' + map[key] + '"]');
            if (field && typeof a[key] === "string") field.value = a[key];
          });
          var select = form.querySelector("#global-product");
          if (select && typeof a.product === "string") select.value = a.product;
          filled = true;
          try { form.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {}
        }
        return reply({
          prepared: true,
          sent: false,
          formFilled: filled,
          subject: subject,
          body: lines.join("\n"),
          mailto: mailto,
          note: "Nothing has been sent. Review the prepared form/email and send it from your email application."
        });
      }
    }
  ];

  window.hxAgentTools = tools;

  tools.forEach(function (tool) {
    try {
      var result = modelContext.registerTool(tool);
      if (result && typeof result.catch === "function") {
        result.catch(function (error) { console.warn("[WebMCP] Could not register " + tool.name + ":", error); });
      }
    } catch (error) {
      console.warn("[WebMCP] Could not register " + tool.name + ":", error);
    }
  });
})();
