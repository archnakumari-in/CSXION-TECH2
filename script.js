const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

document.querySelectorAll('.detail-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.detail-tab').forEach(item => item.classList.remove('active'));
    document.querySelectorAll('.detail-panel').forEach(panel => panel.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.target).classList.add('active');
  });
});
document.getElementById('year').textContent = new Date().getFullYear();

// Build a structured product enquiry and open WhatsApp with the customer's selections.
const productForm = document.getElementById('productForm');
if (productForm) {
  productForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(productForm);
    const value = (key) => (data.get(key) || '').toString().trim();
    const selected = (key) => data.getAll(key).join(', ') || 'Not selected';
    const file = document.getElementById('attachment').files[0];
    const lines = [
      'Hello CSXION TECH, I want to submit a product enquiry.', '',
      'CUSTOMER DETAILS',
      `Name: ${value('customer')}`,
      `Contact: ${value('phone')}`, '',
      'PRODUCT DETAILS',
      `Category: ${value('category')}`,
      `Product Name: ${value('product')}`,
      `Brand: ${value('brand') || 'Not specified'}`,
      `Model Number: ${value('model') || 'Not specified'}`,
      `Product / Charger Type: ${value('type') || 'Not specified'}`,
      `Application: ${value('application') || 'Not specified'}`, '',
      'INPUT SPECIFICATIONS',
      `Input Voltage: ${value('inputVoltage') || 'Not specified'}`,
      `Input Frequency: ${value('frequency') || 'Not specified'}`,
      `Input Current: ${value('inputCurrent') || 'Not specified'}`,
      `Power Factor: ${value('powerFactor') || 'Not specified'}`, '',
      'OUTPUT SPECIFICATIONS',
      `Output Voltage: ${value('outputVoltage') || 'Not specified'}`,
      `Output Current: ${value('outputCurrent') || 'Not specified'}`,
      `Maximum Output Power: ${value('outputPower') || 'Not specified'}`,
      `Output Regulation: ${value('regulation') || 'Not specified'}`, '',
      'CHARGING TECHNOLOGY', selected('technology'), '',
      'CONNECTOR TYPE', selected('connector'), '',
      'PHYSICAL & CUSTOM REQUIREMENTS',
      `Weight: ${value('weight') || 'Not specified'}`,
      `Dimensions / Size: ${value('dimensions') || 'Not specified'}`,
      `PCB Size: ${value('pcb') || 'Not specified'}`,
      `Quantity: ${value('quantity') || 'Not specified'}`,
      `Additional Requirements: ${value('notes') || 'None'}`,
      `Reference Attachment: ${file ? file.name : 'No file selected'}`, '',
      'Please review my requirements and guide me about feasibility, final specifications and next steps.'
    ];
    const whatsappUrl = 'https://wa.me/917844824055?text=' + encodeURIComponent(lines.join('\n'));
    window.open(whatsappUrl, '_blank', 'noopener');
  });
}
