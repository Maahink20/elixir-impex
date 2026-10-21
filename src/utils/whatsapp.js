export const WHATSAPP_NUMBER = '918087513449';

export const generateWhatsAppLink = (type, formData, items) => {
  let message = `Hello Elixir Impex,\n\nI would like to ${type === 'order' ? 'order' : 'enquire about'} the following pharmaceutical products.\n\n`;
  
  message += `*Customer Details:*\n`;
  message += `Name: ${formData.name}\n`;
  message += `Company: ${formData.company}\n`;
  message += `Country: ${formData.country}\n`;
  if (formData.businessType) message += `Business Type: ${formData.businessType}\n`;
  message += `WhatsApp: ${formData.whatsapp}\n`;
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
  
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};
