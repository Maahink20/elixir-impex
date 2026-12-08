export const WHATSAPP_NUMBER = '918087513449';

export const getWhatsAppUrl = (
  message = 'Hello Elixir Impex, I would like to enquire about your pharmaceutical exports.'
) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const generateEnquirySubmissionUrl = (formData, items = []) => {
  let message = `Hello Elixir Impex,\n\nI would like to submit a pharmaceutical export enquiry.\n\n`;

  message += `*Buyer Details:*\n`;
  message += `Name: ${formData.name}\n`;
  message += `Number: ${formData.number}\n`;
  message += `Country: ${formData.country}\n`;
  message += `Address: ${formData.address}\n`;

  if (items.length > 0) {
    message += `\n*Selected Medicines (${items.length}):*\n`;
    items.forEach((item, index) => {
      message += `${index + 1}. ${item.product.name} (${item.product.strength} | ${item.product.packSize}) — Qty: ${item.quantity}\n`;
    });
  } else if (formData.medicineName) {
    message += `\n*Medicine:* ${formData.medicineName}\n`;
  }

  message += `*Amount of Medicine:* ${formData.amount}\n`;
  message += `\nPlease share pricing, availability, and export dossier details.`;

  return getWhatsAppUrl(message);
};

export const generateWhatsAppLink = (type, formData, items) => {
  if (type === 'enquiry' && formData.number !== undefined) {
    return generateEnquirySubmissionUrl(formData, items);
  }

  let message = `Hello Elixir Impex,\n\nI would like to ${type === 'order' ? 'order' : 'enquire about'} the following pharmaceutical products.\n\n`;

  message += `*Customer Details:*\n`;
  message += `Name: ${formData.name}\n`;
  if (formData.company) message += `Company: ${formData.company}\n`;
  message += `Country: ${formData.country}\n`;
  if (formData.businessType) message += `Business Type: ${formData.businessType}\n`;
  message += `WhatsApp: ${formData.whatsapp || formData.number || ''}\n`;
  if (formData.email) message += `Email: ${formData.email}\n`;

  if (type === 'order' && formData.address) {
    message += `Shipping Address: ${formData.address}\n`;
  }

  message += `\n*Products:*\n`;
  items.forEach((item, index) => {
    message += `${index + 1}. ${item.product.name} - ${item.product.strength} - ${item.product.packSize} | Qty: ${item.quantity}\n`;
  });

  if (formData.message) {
    message += `\n*Additional Requirements:*\n${formData.message}\n`;
  }

  message += `\nPlease share further details and quotation.`;

  return getWhatsAppUrl(message);
};
