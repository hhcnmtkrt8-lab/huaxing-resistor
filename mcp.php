<?php
/**
 * Minimal stateless MCP server (Streamable HTTP / JSON-RPC 2.0) for hx-ohm.com.
 * Read-only public company, product and contact tools plus a non-sending RFQ preparation tool.
 * Compatible with MCP protocol version 2025-06-18 (and older clients that negotiate a nearby version).
 */
declare(strict_types=1);
ini_set('display_errors', '0');
error_reporting(E_ALL & ~E_DEPRECATED & ~E_WARNING & ~E_NOTICE);
header_remove('X-Powered-By');

const HX_SERVER_NAME = 'hx-ohm';
const HX_SERVER_VERSION = '1.0.0';
const HX_PROTOCOL_VERSION = '2025-06-18';
const HX_SITE = 'https://hx-ohm.com/';
const HX_EMAIL = 'sales@hx-ohm.com';

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, MCP-Protocol-Version, Mcp-Session-Id, Authorization');
header('Access-Control-Max-Age: 86400');

$method = isset($_SERVER['REQUEST_METHOD']) ? strtoupper((string)$_SERVER['REQUEST_METHOD']) : 'GET';
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function hx_products(): array {
    return [
        ['id' => 'nonInductive', 'name' => 'Non-inductive wirewound resistor', 'category' => 'wirewound', 'summary' => 'Low-inductance winding for high-frequency, pulse and high-stability circuits. High power, customizable.'],
        ['id' => 'wirewound', 'name' => 'Wirewound resistor', 'category' => 'wirewound', 'summary' => 'Alloy wire on an insulated core for dependable power handling and stable electrical performance. Heat resistant, industrial.'],
        ['id' => 'rxm', 'name' => 'RXM wirewound MELF resistor', 'category' => 'wirewound', 'summary' => 'Dual-cap cylindrical construction for chargers, power supplies and energy-saving lighting. 0207-0411, 1 ohm to 100 ohm, UL1412.'],
        ['id' => 'carbon', 'name' => 'Carbon film resistor', 'category' => 'film', 'summary' => 'Cost-efficient general-purpose resistor for volume production. Tape and reel.'],
        ['id' => 'metal', 'name' => 'Metal film resistor', 'category' => 'film', 'summary' => 'Stable temperature behavior and low noise for precision control, sensing and signal circuits.'],
        ['id' => 'oxide', 'name' => 'Metal oxide film resistor', 'category' => 'film', 'summary' => 'Heat-resistant, pulse-capable resistor for power, appliance and industrial electronics.'],
        ['id' => 'forming', 'name' => 'Lead forming and assembly', 'category' => 'custom', 'summary' => 'Project-specific lead bends, forming and taping for automated production lines.'],
        ['id' => 'highPower', 'name' => 'High-power resistor', 'category' => 'custom', 'summary' => 'Multiple body styles for power applications with demanding thermal loads.'],
    ];
}

function hx_company(): array {
    return [
        'legalName' => 'Shenzhen Xianyang Huaxing Electromechanical Co., Ltd.',
        'chineseName' => '深圳市咸阳华星机电有限公司',
        'founded' => '2006',
        'location' => "Shenzhen, Guangdong, China",
        'productionAddress' => "Room 601, Bldg 36, Shunde Zhifu Park, No. 8 Erhuan Rd, Xingtan, Shunde, Foshan, Guangdong, China",
        'website' => HX_SITE,
        'capabilities' => ['8 automated resistor lines', '8 core resistor series (CF, MF, MOF, RI40, KNP, NKNP, RXM, CR)', 'Custom lead forming, taping and packaging', 'Engineering selection support', 'Quality documentation on request'],
        'quality' => 'Published quality information lists ISO 9001, UL, CQC and RoHS/SVHC compliance. Certificate scope and validity are confirmed per product and model before ordering.',
        'workflow' => ['Specify the application', 'Confirm the construction', 'Move from sample to volume'],
    ];
}

function hx_contact(): array {
    return [
        'company' => 'Shenzhen Xianyang Huaxing Electromechanical Co., Ltd.',
        'phone' => '+86-757-27783601',
        'email' => HX_EMAIL,
        'address' => "Room 601, Bldg 36, Shunde Zhifu Park, No. 8 Erhuan Rd, Xingtan, Shunde, Foshan, Guangdong, China",
        'rfqUrl' => HX_SITE . '#rfq',
        'contactPage' => HX_SITE . 'contact-us.html',
        'aboutPage' => HX_SITE . 'about-us.html',
        'termsPage' => HX_SITE . 'terms.html',
    ];
}

function hx_tools(): array {
    $empty = new stdClass();
    return [
        [
            'name' => 'list_resistor_products',
            'description' => 'List resistor products manufactured by Shenzhen Xianyang Huaxing Electromechanical Co., Ltd. Optionally filter by category: wirewound, film or custom.',
            'inputSchema' => [
                'type' => 'object',
                'properties' => [
                    'category' => [
                        'type' => 'string',
                        'enum' => ['all', 'wirewound', 'film', 'custom'],
                        'description' => "Optional product category filter. Use 'all' to list every product.",
                    ],
                ],
                'additionalProperties' => false,
            ],
            'annotations' => ['readOnlyHint' => true],
        ],
        [
            'name' => 'get_company_information',
            'description' => 'Get company identity, founding year, location, manufacturing capabilities, quality information and links for supplier evaluation.',
            'inputSchema' => ['type' => 'object', 'properties' => $empty, 'additionalProperties' => false],
            'annotations' => ['readOnlyHint' => true],
        ],
        [
            'name' => 'get_contact_information',
            'description' => 'Get the company phone number, email, production address and links to the contact page and RFQ form.',
            'inputSchema' => ['type' => 'object', 'properties' => $empty, 'additionalProperties' => false],
            'annotations' => ['readOnlyHint' => true],
        ],
        [
            'name' => 'prepare_rfq',
            'description' => 'Prepare a resistor request for quotation and return a mailto link and summary. Does NOT send any message or store data; the user must review and send the email.',
            'inputSchema' => [
                'type' => 'object',
                'properties' => [
                    'name' => ['type' => 'string', 'description' => 'Contact name.'],
                    'company' => ['type' => 'string', 'description' => 'Company name (optional).'],
                    'email' => ['type' => 'string', 'description' => 'Work email address.'],
                    'country' => ['type' => 'string', 'description' => 'Country or region (optional).'],
                    'product' => ['type' => 'string', 'enum' => ['', 'nonInductive', 'wirewound', 'rxm', 'carbon', 'metal', 'oxide', 'forming', 'highPower'], 'description' => 'Product interest option value (optional).'],
                    'quantity' => ['type' => 'string', 'description' => 'Estimated quantity (optional).'],
                    'message' => ['type' => 'string', 'description' => 'RFQ requirement: resistance, power, tolerance, dimensions, quantity and target date.'],
                ],
                'required' => ['name', 'email', 'message'],
                'additionalProperties' => false,
            ],
            'annotations' => ['readOnlyHint' => false, 'destructiveHint' => false, 'idempotentHint' => true],
        ],
    ];
}

function hx_call_tool(string $name, array $args): array {
    if ($name === 'list_resistor_products') {
        $cat = isset($args['category']) ? (string)$args['category'] : 'all';
        $out = [];
        foreach (hx_products() as $p) {
            if ($cat === 'all' || $p['category'] === $cat) {
                $out[] = ['id' => $p['id'], 'name' => $p['name'], 'category' => $p['category'], 'summary' => $p['summary'], 'url' => HX_SITE . '#products'];
            }
        }
        return ['site' => HX_SITE, 'category' => $cat, 'count' => count($out), 'products' => $out];
    }
    if ($name === 'get_company_information') {
        return ['company' => hx_company(), 'links' => ['home' => HX_SITE, 'about' => HX_SITE . 'about-us.html', 'contact' => HX_SITE . 'contact-us.html', 'terms' => HX_SITE . 'terms.html']];
    }
    if ($name === 'get_contact_information') {
        return hx_contact();
    }
    if ($name === 'prepare_rfq') {
        $option = null;
        foreach (hx_products() as $p) {
            if ($p['id'] === ($args['product'] ?? '')) { $option = $p; break; }
        }
        $productLabel = $option ? $option['name'] : 'Not selected';
        $subject = 'Website RFQ — ' . (($args['company'] ?? '') !== '' ? $args['company'] : ($args['name'] ?? 'RFQ'));
        $lines = [
            'Website RFQ', '',
            'Name: ' . ($args['name'] ?? '-'),
            'Company: ' . ($args['company'] ?? '-'),
            'Work email: ' . ($args['email'] ?? '-'),
            'Country / region: ' . ($args['country'] ?? '-'),
            'Product interest: ' . $productLabel,
            'Estimated quantity: ' . ($args['quantity'] ?? '-'),
            '', 'Requirement:', $args['message'] ?? '',
        ];
        $body = implode("\n", $lines);
        $mailto = 'mailto:' . HX_EMAIL . '?subject=' . rawurlencode($subject) . '&body=' . rawurlencode($body);
        return ['prepared' => true, 'sent' => false, 'subject' => $subject, 'body' => $body, 'mailto' => $mailto, 'note' => 'Nothing has been sent. Review the prepared email and send it from your email application.'];
    }
    return [];
}

function hx_error($id, int $code, string $message): array {
    return ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $message]];
}

function hx_handle(array $msg): ?array {
    $hasId = array_key_exists('id', $msg) && $msg['id'] !== null;
    $id = $hasId ? $msg['id'] : null;
    $rpcMethod = isset($msg['method']) ? (string)$msg['method'] : '';
    $params = isset($msg['params']) && is_array($msg['params']) ? $msg['params'] : [];
    if (!$hasId) {
        return null; // notification, e.g. notifications/initialized
    }
    if ($rpcMethod === 'initialize') {
        $pv = isset($params['protocolVersion']) && is_string($params['protocolVersion']) ? $params['protocolVersion'] : HX_PROTOCOL_VERSION;
        return ['jsonrpc' => '2.0', 'id' => $id, 'result' => [
            'protocolVersion' => $pv,
            'capabilities' => ['tools' => ['listChanged' => false]],
            'serverInfo' => ['name' => HX_SERVER_NAME, 'title' => 'Xianyang Huaxing Resistor MCP Server', 'version' => HX_SERVER_VERSION],
            'instructions' => 'Public tools for Xianyang Huaxing, a resistor manufacturer in Shenzhen, China. Use list_resistor_products, get_company_information and get_contact_information for buyer evaluation. prepare_rfq returns a mailto link and never sends or stores a message. Verify specifications and certificates in writing before ordering.',
        ]];
    }
    if ($rpcMethod === 'ping') {
        return ['jsonrpc' => '2.0', 'id' => $id, 'result' => new stdClass()];
    }
    if ($rpcMethod === 'tools/list') {
        return ['jsonrpc' => '2.0', 'id' => $id, 'result' => ['tools' => hx_tools()]];
    }
    if ($rpcMethod === 'tools/call') {
        $toolName = isset($params['name']) ? (string)$params['name'] : '';
        $known = false;
        foreach (hx_tools() as $t) {
            if ($t['name'] === $toolName) { $known = true; break; }
        }
        if (!$known) {
            return hx_error($id, -32602, 'Unknown tool: ' . $toolName);
        }
        $args = isset($params['arguments']) && is_array($params['arguments']) ? $params['arguments'] : [];
        $data = hx_call_tool($toolName, $args);
        return ['jsonrpc' => '2.0', 'id' => $id, 'result' => [
            'content' => [['type' => 'text', 'text' => json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)]],
            'isError' => false,
        ]];
    }
    return hx_error($id, -32601, 'Method not found: ' . $rpcMethod);
}

if ($method === 'GET') {
    if (stripos((string)($_SERVER['HTTP_ACCEPT'] ?? ''), 'text/event-stream') !== false) {
        http_response_code(405);
        header('Allow: POST');
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['error' => 'SSE stream not supported; use POST JSON-RPC at this endpoint.'], JSON_UNESCAPED_SLASHES);
        exit;
    }
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: public, max-age=300');
    echo json_encode([
        'name' => HX_SERVER_NAME,
        'title' => 'Xianyang Huaxing Resistor MCP Server',
        'version' => HX_SERVER_VERSION,
        'description' => 'Public read-only tools for Xianyang Huaxing resistor products and an RFQ preparation helper.',
        'protocolVersion' => HX_PROTOCOL_VERSION,
        'endpoint' => 'https://hx-ohm.com/mcp.php',
        'transport' => ['type' => 'streamable-http', 'url' => 'https://hx-ohm.com/mcp.php'],
        'authentication' => 'none',
        'tools' => array_map(function ($t) { return $t['name']; }, hx_tools()),
    ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

if ($method !== 'POST') {
    http_response_code(405);
    header('Allow: GET, POST, OPTIONS');
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$raw = file_get_contents('php://input');
$decoded = json_decode((string)$raw, true);
if (!is_array($decoded)) {
    http_response_code(400);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(hx_error(null, -32700, 'Parse error'), JSON_UNESCAPED_SLASHES);
    exit;
}

// Support JSON-RPC batch arrays as well as single messages.
$isBatch = array_keys($decoded) === range(0, count($decoded) - 1) && count($decoded) > 0;
$messages = $isBatch ? $decoded : [$decoded];
$responses = [];
$hasRequest = false;
foreach ($messages as $msg) {
    if (!is_array($msg)) continue;
    $hadId = array_key_exists('id', $msg) && $msg['id'] !== null;
    $resp = hx_handle($msg);
    if ($resp !== null) { $responses[] = $resp; }
    if ($hadId) { $hasRequest = true; }
}

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('MCP-Protocol-Version: ' . HX_PROTOCOL_VERSION);
if (!$hasRequest) {
    http_response_code(202);
    exit;
}
http_response_code(200);
if ($isBatch) {
    echo json_encode($responses, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
} else {
    $first = $responses[0] ?? hx_error(null, -32600, 'Invalid Request');
    echo json_encode($first, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
}
