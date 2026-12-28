/** WhatsApp quote template that collects load details before any price.
 * Final rate is confirmed by the team after load details — no price online. */
export function buildQuoteWhatsAppText(
  isUrdu: boolean,
  context: { route?: string; vehicle?: string } = {}
): string {
  if (isUrdu) {
    return [
      'السلام علیکم وڑائچ گڈز ٹرانسپورٹ کمپنی! مجھے مکمل گاڑی (FTL) کا کوٹ چاہیے۔',
      context.route ? `• روٹ: ${context.route}` : '• روانگی شہر/علاقہ: ',
      context.route ? '' : '• منزل شہر/علاقہ: ',
      context.vehicle ? `• گاڑی: ${context.vehicle}` : '• مطلوبہ گاڑی: ',
      '• سامان کی قسم: ',
      '• وزن/مقدار: ',
      '• لوڈنگ تاریخ اور ترجیحی وقت: ',
      'براہِ کرم لوڈ تفصیلات دیکھ کر کرایہ کنفرم کریں۔',
    ]
      .filter(Boolean)
      .join('\n');
  }
  return [
    'Hello Warraich Goods Transport Company! I need a dedicated full-truck (FTL) quote.',
    context.route ? `• Route: ${context.route}` : '• From city/area: ',
    context.route ? '' : '• To city/area: ',
    context.vehicle ? `• Vehicle: ${context.vehicle}` : '• Preferred vehicle: ',
    '• Cargo type: ',
    '• Weight/quantity: ',
    '• Loading date & preferred time: ',
    'Please confirm the final rate after checking these load details.',
  ]
      .filter(Boolean)
      .join('\n');
}
